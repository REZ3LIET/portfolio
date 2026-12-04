// Mind-map explorer for the metacognition taxonomy (modelled on the Causality-and-LLM survey
// site's taxonomy explorer). The data lives in two files:
//
// 1. assets/data/metacognition-headings.md — the tree of headings and their descriptions:
//   "# Title"            the taxonomy's name (root node)
//   "##" / "###" / ...   headings are branch nodes, in map order
//   "> text"             under a heading (or the title): its description, shown in the drawer
//   (Papers written in the markdown format below still work here too.)
//   "* Paper title"      a paper filed under the heading above it, with indented
//                        "- Task:", "- Source: URL" and "- Tags: a, b" lines.
//
// 2. assets/data/metacognition-papers.csv — one row per paper, with a header row:
//   paper name, source, heading 1, heading 2, heading 3+, task, tags
//   "heading 3+" goes deeper with ";" (Self-Awareness;Calibration = levels 3 and 4) and tags are
//   ";"-separated. A paper filed in two places gets two rows (same name and source). Heading
//   names are matched to the markdown ignoring case; a heading the markdown doesn't have is
//   still shown, and a warning is logged to the browser console (usually a typo).
//   Column order doesn't matter; columns are found by their header names.
// Clicking any box opens the side drawer with its details (a branch also opens on the map); the
// +/× button on a branch opens or closes it. The open node is kept in the URL hash
// (#/self-monitoring/process), so a view can be shared; "All papers" is #all-papers.
(() => {
  const HEADINGS_SOURCE = '../assets/data/metacognition-headings.md';
  const PAPERS_SOURCE = '../assets/data/metacognition-papers.csv';
  const NODE_WIDTH = 190;
  const PAPER_WIDTH = 236;
  const ROOT_WIDTH = 208;
  const COLUMN_GAP = 242;
  const ROW_GAP = 76;
  const AREA_HUES = [195, 262, 150, 28, 330, 50, 100];

  const $ = id => document.getElementById(id);
  const viewport = $('mindmap-viewport');
  const sizer = $('mindmap-sizer');
  const canvas = $('mindmap-canvas');
  const edgesLayer = $('mindmap-edges');
  const nodesLayer = $('mindmap-nodes');
  const search = $('topic-search');
  const empty = $('topic-empty');
  const toggleAll = $('toggle-all');
  const drawer = $('topic-drawer');
  const tagBar = $('tag-bar');

  const state = {
    expanded: new Set(), matches: new Set(), selectedId: null, zoom: 1, width: 900, height: 620, entries: [],
    tags: new Set(), tagMode: 'any', // tags: lower-cased tags picked in the tag bar
  };
  const byId = new Map();
  let root = null;
  let paperIndex = new Map(); // paper key -> { ...paper, nodes: [every map node for this paper] }
  let tagNames = new Map(); // lower-cased tag -> { name, count }
  let visibleIds = null; // while a tag filter is on: ids of the nodes that stay on the map

  // ---------- parsing ----------
  // Light clean-up of inline maths such as "$\pi$" and doubled spaces.
  const GREEK = { pi: 'π', alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', theta: 'θ', lambda: 'λ', mu: 'μ', sigma: 'σ', phi: 'φ' };
  const cleanText = text => text
    .replace(/\$([^$]*)\$/g, (_, maths) => maths.replace(/\\([a-z]+)/gi, (m, name) => GREEK[name.toLowerCase()] ?? name))
    .replace(/\s{2,}/g, ' ')
    .trim();
  const slugify = text => text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    .slice(0, 60).replace(/-$/, '') || 'item';
  const URL_RE = /^(.*?)\s*(https?:\/\/\S+)\s*$/;
  const tagKey = tag => tag.toLowerCase();

  const parse = markdown => {
    const top = { kind: 'heading', name: 'Taxonomy', children: [] };
    const stack = [top];
    let headingDepth = 0;
    let paper = null; // the paper whose detail lines are being read
    // <!-- comments --> are ignored, so the file can carry notes for whoever edits it
    for (const raw of markdown.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/)) {
      if (!raw.trim()) continue;
      const heading = /^(#{1,6})\s+(.*)$/.exec(raw);
      if (heading) {
        paper = null;
        const level = heading[1].length;
        if (level === 1) { top.name = cleanText(heading[2]); headingDepth = 0; stack.length = 1; continue; }
        const depth = Math.min(level - 1, stack.length);
        const node = { kind: 'heading', name: cleanText(heading[2]), children: [] };
        stack[depth - 1].children.push(node);
        stack.length = depth;
        stack[depth] = node;
        headingDepth = depth;
        continue;
      }
      const owner = stack[headingDepth];
      const quote = /^\s*>\s?(.*)$/.exec(raw);
      if (quote) {
        const text = cleanText(quote[1]);
        if (text) owner.description = owner.description ? `${owner.description} ${text}` : text;
        continue;
      }
      const line = /^(\s*)(?:[-*+]\s+)?(.*)$/.exec(raw);
      const indent = line[1].replace(/\t/g, '    ').length;
      const text = line[2].trim();
      if (!text) continue;
      const label = /^(task|problem|source|link|url|tags?)\s*:\s*(.*)$/i.exec(text);
      if (paper && (indent > 0 || label)) {
        const kind = label?.[1].toLowerCase();
        const bareUrl = URL_RE.exec(text);
        if (kind === 'task' || kind === 'problem') {
          const value = cleanText(label[2]);
          paper.task = paper.task ? `${paper.task} ${value}` : value;
        } else if (kind === 'tag' || kind === 'tags') {
          label[2].split(/[,;]/).map(t => cleanText(t.replace(/^#/, ''))).filter(Boolean).forEach(t => {
            if (!paper.tags.some(x => tagKey(x) === tagKey(t))) paper.tags.push(t);
          });
        } else if (kind) { // source / link / url
          const link = URL_RE.exec(label[2]);
          if (link) paper.url = link[2];
          else if (label[2].trim()) (paper.notes ||= []).push(cleanText(label[2]));
        } else if (bareUrl && !bareUrl[1]) {
          paper.url = bareUrl[2];
        } else {
          (paper.notes ||= []).push(cleanText(text));
        }
        continue;
      }
      // a new paper (a leaf) under the current heading
      paper = { title: cleanText(text), task: '', url: '', tags: [] };
      owner.children.push({ kind: 'paper', name: paper.title, paper, children: [] });
    }
    return top;
  };

  // RFC 4180 CSV: quoted fields may hold commas, doubled quotes ("") and line breaks.
  const parseCsv = text => {
    const rows = [];
    let row = [];
    let field = '';
    let quoted = false;
    const src = text.replace(/^﻿/, ''); // Excel's UTF-8 byte-order mark
    for (let i = 0; i < src.length; i += 1) {
      const ch = src[i];
      if (quoted) {
        if (ch === '"' && src[i + 1] === '"') { field += '"'; i += 1; } else if (ch === '"') quoted = false; else field += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') { row.push(field); field = ''; } else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && src[i + 1] === '\n') i += 1;
        row.push(field); rows.push(row); row = []; field = '';
      } else field += ch;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    return rows.filter(r => r.some(cell => cell.trim()));
  };

  const splitList = value => (value || '').split(';').map(v => cleanText(v)).filter(Boolean);

  // Files each CSV row's paper under its headings, creating any heading the markdown lacks.
  const addCsvPapers = (top, text) => {
    const [header, ...rows] = parseCsv(text);
    if (!header) return;
    const norm = s => s.toLowerCase().replace(/[^a-z0-9+]/g, '');
    const col = (...names) => header.findIndex(h => names.includes(norm(h)));
    const at = {
      title: col('papername', 'paper', 'title', 'name'),
      url: col('source', 'url', 'link'),
      h1: col('heading1'),
      h2: col('heading2'),
      h3: col('heading3+', 'heading3'),
      task: col('task', 'problem'),
      tags: col('tags', 'tag'),
      notes: col('notes', 'note'),
    };
    if (at.title < 0) { console.warn('[taxonomy] papers CSV has no "paper name" column; no papers loaded.'); return; }
    const missing = new Set();
    rows.forEach((cells, r) => {
      const get = key => (at[key] >= 0 ? (cells[at[key]] ?? '').trim() : '');
      const title = cleanText(get('title'));
      if (!title) return;
      const path = [get('h1'), get('h2'), ...splitList(get('h3'))].map(cleanText).filter(Boolean);
      let owner = top;
      let invented = false; // warn once per row, at the first heading the markdown lacks
      path.forEach((name, depth) => {
        let next = owner.children.find(c => c.kind === 'heading' && c.name.toLowerCase() === name.toLowerCase());
        if (!next) {
          next = { kind: 'heading', name, children: [] };
          owner.children.push(next);
          const where = [...path.slice(0, depth), name].join(' › ');
          if (!invented && !missing.has(where)) console.warn(`[taxonomy] CSV row ${r + 2}: heading "${where}" is not in the headings markdown (typo?). It is shown without a description.`);
          missing.add(where);
          invented = true;
        }
        owner = next;
      });
      if (!path.length) console.warn(`[taxonomy] CSV row ${r + 2}: "${title}" has no heading, so it sits under the root.`);
      const paper = { title, task: cleanText(get('task')), url: get('url'), tags: [] };
      splitList(get('tags')).forEach(t => { if (!paper.tags.some(x => tagKey(x) === tagKey(t))) paper.tags.push(t); });
      const notes = splitList(get('notes'));
      if (notes.length) paper.notes = notes;
      owner.children.push({ kind: 'paper', name: title, paper, children: [] });
    });
  };

  const index = (node, parent, branch) => {
    node.parent = parent;
    node.branch = branch;
    node.depth = parent ? parent.depth + 1 : 0;
    const used = new Set();
    node.children.forEach((child, i) => {
      let slug = slugify(child.name);
      while (used.has(slug)) slug += '-';
      used.add(slug);
      child.id = node.id ? `${node.id}/${slug}` : slug;
      index(child, node, parent ? branch : i);
    });
    if (node.kind === 'paper') {
      node.paper.key = node.paper.url || node.paper.title.toLowerCase();
      node.paperKeys = new Set([node.paper.key]);
    } else {
      node.paperKeys = new Set(node.children.flatMap(c => [...c.paperKeys]));
    }
    byId.set(node.id, node);
  };

  const ancestors = node => {
    const list = [];
    for (let n = node.parent; n; n = n.parent) list.unshift(n);
    return list;
  };
  const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;
  const hueOf = node => AREA_HUES[Math.max(0, node.branch ?? 0) % AREA_HUES.length];
  const hostOf = url => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } };
  const pathName = node => (node.depth ? [...ancestors(node).slice(1), node].map(n => n.name).join(' › ') : node.name);
  const nodeEl = id => nodesLayer.querySelector(`.mind-node[data-id="${CSS.escape(id)}"]`);
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const isShown = node => !visibleIds || visibleIds.has(node.id);
  const kidsOf = node => node.children.filter(isShown);
  const branchIds = () => [...byId.values()].filter(n => kidsOf(n).length && isShown(n)).map(n => n.id);
  const tagLabel = key => tagNames.get(key)?.name ?? key;

  // ---------- tags ----------
  const filterOn = () => state.tags.size > 0;
  const paperMatches = paper => {
    if (!filterOn()) return true;
    const own = new Set(paper.tags.map(tagKey));
    const picked = [...state.tags];
    return state.tagMode === 'all' ? picked.every(t => own.has(t)) : picked.some(t => own.has(t));
  };
  // papers under a node that pass the filter
  const shownKeys = node => (filterOn() ? [...node.paperKeys].filter(k => paperMatches(paperIndex.get(k))) : [...node.paperKeys]);
  const countLabel = node => {
    if (node.kind === 'paper') return node.paper.tags.length ? node.paper.tags.join(' · ') : (hostOf(node.paper.url) || 'Paper');
    const total = node.paperKeys.size;
    if (!total) return 'No papers yet';
    return filterOn() ? `${shownKeys(node).length} of ${plural(total, 'paper')}` : plural(total, 'paper');
  };

  // ---------- small DOM helper ----------
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null || value === false) continue;
      if (key === 'class') el.className = value;
      else if (key === 'style') el.style.cssText = value;
      else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
      else el.setAttribute(key, value === true ? '' : value);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid);
    return el;
  };

  // ---------- layout: a column per depth, leaves stacked top to bottom, parents centred on children ----------
  const widthOf = node => (node.depth === 0 ? ROOT_WIDTH : node.kind === 'paper' ? PAPER_WIDTH : NODE_WIDTH);
  const layout = () => {
    const entries = [];
    const links = [];
    let nextY = 56;
    let right = 0;
    const visit = node => {
      const entry = { node, x: 56 + node.depth * COLUMN_GAP, y: 0, width: widthOf(node) };
      entries.push(entry);
      right = Math.max(right, entry.x + entry.width);
      const kids = kidsOf(node);
      if (kids.length && state.expanded.has(node.id)) {
        const childEntries = kids.map(visit);
        entry.y = (childEntries[0].y + childEntries[childEntries.length - 1].y) / 2;
        childEntries.forEach(kid => links.push([entry, kid]));
      } else {
        entry.y = nextY;
        nextY += ROW_GAP;
      }
      return entry;
    };
    visit(root);
    const contentHeight = Math.max(ROW_GAP, nextY);
    const height = Math.max(viewport.clientHeight || 620, contentHeight + 40);
    const shift = Math.max(0, (height - contentHeight) / 2);
    entries.forEach(e => { e.y += shift; });
    state.width = right + 90;
    state.height = height;
    return { entries, links };
  };

  const render = () => {
    const { entries, links } = layout();
    state.entries = entries;
    // keep keyboard focus on the same node across re-renders
    const active = document.activeElement;
    const activeNode = active?.closest?.('.mind-node');
    const refocus = activeNode ? { id: activeNode.dataset.id, toggle: active.classList.contains('mind-toggle') } : null;

    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;
    edgesLayer.setAttribute('viewBox', `0 0 ${state.width} ${state.height}`);
    edgesLayer.setAttribute('width', state.width);
    edgesLayer.setAttribute('height', state.height);
    edgesLayer.replaceChildren(...links.map(([from, to]) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const startX = from.x + from.width;
      const endX = to.x;
      const bend = startX + (endX - startX) / 2;
      path.setAttribute('d', `M ${startX} ${from.y} C ${bend} ${from.y}, ${bend} ${to.y}, ${endX} ${to.y}`);
      path.setAttribute('class', `depth-${from.node.depth}${to.node.kind === 'paper' ? ' to-paper' : ''}`);
      path.style.setProperty('--hue', hueOf(to.node));
      return path;
    }));

    nodesLayer.replaceChildren(...entries.map(entry => {
      const { node } = entry;
      const branch = kidsOf(node).length > 0;
      const open = branch && state.expanded.has(node.id);
      const selected = state.selectedId === node.id;
      const classes = ['mind-node', node.kind === 'paper' ? 'paper-node' : 'heading-node'];
      if (node.depth === 0) classes.push('root-node');
      if (state.matches.has(node.id)) classes.push('is-match');
      if (selected) classes.push('is-selected');
      if (branch) classes.push('has-toggle');
      if (open) classes.push('is-open');
      return h('div', {
        class: classes.join(' '), 'data-id': node.id,
        style: `left:${entry.x}px;top:${entry.y}px;width:${entry.width}px;--hue:${hueOf(node)}`,
      },
      h('button', {
        type: 'button', class: 'mind-main', role: 'treeitem', 'aria-level': String(node.depth + 1),
        'aria-expanded': branch ? String(open) : null, 'aria-selected': selected ? 'true' : null,
        title: node.kind === 'paper' ? node.name : (node.description || null),
        onclick: () => select(node),
      },
      h('span', { class: 'mind-label' }, node.name),
      h('span', { class: 'mind-count' }, countLabel(node))),
      branch
        ? h('button', {
          type: 'button', class: 'mind-toggle', tabindex: '-1',
          'aria-label': `${open ? 'Collapse' : 'Expand'} ${node.name}`, title: open ? 'Collapse' : 'Expand',
          onclick: () => toggle(node),
        }, h('span', { 'aria-hidden': 'true' }, '+'))
        : h('span', { class: 'mind-leaf-arrow', 'aria-hidden': 'true' }, '→'));
    }));

    $('visible-topics').textContent = entries.length;
    const all = branchIds();
    toggleAll.textContent = all.length && all.every(id => state.expanded.has(id)) ? 'Collapse all' : 'Expand all';
    applyZoom();
    if (refocus) {
      const el = nodeEl(refocus.id);
      (refocus.toggle ? el?.querySelector('.mind-toggle') : el?.querySelector('.mind-main'))?.focus({ preventScroll: true });
    }
  };

  // ---------- zoom / pan ----------
  const applyZoom = () => {
    canvas.style.transform = `scale(${state.zoom})`;
    // extra room on the right while the drawer is open, so the last column can scroll out from under it
    sizer.style.width = `${Math.max(viewport.clientWidth, state.width * state.zoom + drawerCover())}px`;
    sizer.style.height = `${Math.max(viewport.clientHeight, state.height * state.zoom)}px`;
  };

  const setZoom = value => {
    const previous = state.zoom;
    const cx = viewport.scrollLeft + viewport.clientWidth / 2;
    const cy = viewport.scrollTop + viewport.clientHeight / 2;
    state.zoom = Math.max(0.18, Math.min(1.4, value));
    applyZoom();
    viewport.scrollLeft = cx * (state.zoom / previous) - viewport.clientWidth / 2;
    viewport.scrollTop = cy * (state.zoom / previous) - viewport.clientHeight / 2;
  };

  const fitMap = () => {
    const scale = Math.min((viewport.clientWidth - drawerCover() - 36) / state.width, (viewport.clientHeight - 36) / state.height, 1.08);
    state.zoom = Math.max(0.18, scale);
    applyZoom();
    viewport.scrollTo({ left: 0, top: Math.max(0, (state.height * state.zoom - viewport.clientHeight) / 2), behavior: smooth() });
  };

  // Scrolls the map so a node is in view, centred vertically. On wide maps it sits a little in
  // from the left so its parent stays visible; on narrow (phone) maps it is centred.
  // On wide screens the open drawer covers the right of the map, so the node and its open
  // children are fitted into the part left of it (scrolling only when they are not already).
  const drawerCover = () => (!drawer.hidden && viewport.clientWidth >= 700 ? drawer.offsetWidth : 0);
  const reveal = (node, { force = true } = {}) => {
    const entry = state.entries.find(e => e.node === node);
    if (!entry) return;
    const z = state.zoom;
    const top = Math.max(0, entry.y * z - viewport.clientHeight / 2);
    if (viewport.clientWidth < 700) {
      viewport.scrollTo({ left: Math.max(0, (entry.x + entry.width / 2) * z - viewport.clientWidth / 2), top, behavior: smooth() });
      return;
    }
    const kids = state.expanded.has(node.id) ? kidsOf(node) : [];
    const lo = (entry.x - 24) * z;
    const hi = (kids.length ? entry.x + COLUMN_GAP + Math.max(...kids.map(widthOf)) : entry.x + entry.width) * z + 24 * z;
    const room = viewport.clientWidth - drawerCover();
    const inView = lo >= viewport.scrollLeft && hi <= viewport.scrollLeft + room
      && entry.y * z >= viewport.scrollTop + 30 && entry.y * z <= viewport.scrollTop + viewport.clientHeight - 30;
    if (!force && inView) return;
    // show a bit of the parent column if the span still fits, otherwise start at the node
    const withParent = (entry.x - COLUMN_GAP * 0.6) * z;
    const left = hi - lo <= room ? Math.min(lo, Math.max(hi - room, withParent)) : lo;
    viewport.scrollTo({ left: Math.max(0, left), top, behavior: smooth() });
  };

  let pan = null;
  viewport.addEventListener('pointerdown', event => {
    if (event.target.closest('.mind-node') || event.button !== 0) return;
    pan = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.classList.add('is-panning');
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointermove', event => {
    if (!pan) return;
    viewport.scrollLeft = pan.left - (event.clientX - pan.x);
    viewport.scrollTop = pan.top - (event.clientY - pan.y);
  });
  const endPan = () => { pan = null; viewport.classList.remove('is-panning'); };
  viewport.addEventListener('pointerup', endPan);
  viewport.addEventListener('pointercancel', endPan);

  // ---------- expand / collapse ----------
  const toggle = node => {
    if (state.expanded.has(node.id)) {
      // closing a branch closes everything below it too
      [...state.expanded].forEach(id => {
        if (node.depth === 0 || id === node.id || id.startsWith(`${node.id}/`)) state.expanded.delete(id);
      });
    } else {
      state.expanded.add(node.id);
    }
    render();
  };

  // Search and the tag filter open branches temporarily; these snapshots put the map back as it
  // was when they are cleared.
  let beforeSearch = null;
  let beforeFilter = null;

  const setAll = open => {
    state.expanded = open ? new Set(branchIds()) : new Set(['']);
    if (beforeSearch) beforeSearch = new Set(state.expanded);
    if (!open) state.zoom = 1;
    render();
    if (open) setTimeout(fitMap, 0);
    else viewport.scrollTo({ left: 0, top: 0 });
  };

  const searchText = node => (node.kind === 'paper'
    ? [node.name, node.paper.task, ...node.paper.tags, ...(node.paper.notes ?? [])]
    : [node.name, node.description]).filter(Boolean).join(' ').toLowerCase();

  const runSearch = value => {
    const term = value.trim().toLowerCase();
    state.matches.clear();
    if (term && !beforeSearch) beforeSearch = new Set(state.expanded);
    if (beforeSearch) state.expanded = new Set(beforeSearch);
    if (!term) beforeSearch = null;
    if (term) {
      byId.forEach(node => {
        if (node.depth > 0 && isShown(node) && searchText(node).includes(term)) {
          state.matches.add(node.id);
          ancestors(node).forEach(a => state.expanded.add(a.id));
        }
      });
    }
    updateEmpty(term);
    render();
    const first = [...state.matches][0];
    if (first != null) reveal(byId.get(first));
  };

  const updateEmpty = (term = search.value.trim()) => {
    if (filterOn() && !shownKeys(root).length) {
      empty.textContent = state.tagMode === 'all' ? 'No paper has all of the selected tags.' : 'No paper has these tags.';
      empty.hidden = false;
    } else if (term && !state.matches.size) {
      empty.textContent = 'No matching topics or papers.';
      empty.hidden = false;
    } else {
      empty.hidden = true;
    }
  };

  // ---------- tag filter ----------
  const applyTagFilter = () => {
    if (!filterOn()) {
      visibleIds = null;
      if (beforeFilter) { state.expanded = beforeFilter; beforeFilter = null; }
    } else {
      if (!beforeFilter) beforeFilter = new Set(state.expanded);
      visibleIds = new Set(['']);
      byId.forEach(node => {
        if (node.kind === 'paper' && paperMatches(node.paper)) {
          visibleIds.add(node.id);
          ancestors(node).forEach(a => visibleIds.add(a.id));
        }
      });
      // open every branch that leads to a matching paper, so the results show at once
      state.expanded = new Set([...visibleIds].filter(id => byId.get(id).kind !== 'paper'));
    }
    if (search.value.trim()) beforeSearch = new Set(state.expanded);
    renderTagBar();
    if (search.value.trim()) runSearch(search.value); else { updateEmpty(); render(); }
    refreshDrawer();
    if (filterOn()) setTimeout(fitMap, 0);
  };

  const toggleTag = key => {
    if (state.tags.has(key)) state.tags.delete(key); else state.tags.add(key);
    applyTagFilter();
  };

  const renderTagBar = () => {
    tagBar.hidden = tagNames.size === 0;
    if (tagBar.hidden) return;
    $('tag-list').replaceChildren(...[...tagNames.entries()]
      .sort((a, b) => b[1].count - a[1].count || a[1].name.localeCompare(b[1].name))
      .map(([key, { name, count }]) => h('button', {
        type: 'button', class: 'tag-chip', 'aria-pressed': String(state.tags.has(key)), onclick: () => toggleTag(key),
      }, h('span', {}, name), h('span', { class: 'tag-count' }, String(count)))));
    const mode = $('tag-mode');
    mode.textContent = state.tagMode === 'all' ? 'Match all' : 'Match any';
    mode.setAttribute('aria-pressed', String(state.tagMode === 'all'));
    mode.hidden = state.tags.size < 2;
    $('tag-clear').hidden = !filterOn();
    $('tag-status').textContent = filterOn()
      ? `${shownKeys(root).length} of ${plural(paperIndex.size, 'paper')} shown`
      : '';
  };

  // ---------- drawer ----------
  const tagChips = tags => h('div', { class: 'drawer-tags' }, tags.map(tag => {
    const key = tagKey(tag);
    const on = state.tags.has(key);
    return h('button', {
      type: 'button', class: 'tag-chip', 'aria-pressed': String(on),
      title: on ? `Stop filtering by “${tag}”` : `Show only papers tagged “${tag}”`,
      onclick: () => toggleTag(key),
    }, tag);
  }));

  const section = (kicker, ...content) => h('section', {}, h('p', { class: 'drawer-kicker' }, kicker), content);

  const childList = kids => h('ul', { class: 'sibling-list' }, kids.map(child => h('li', {},
    h('button', { type: 'button', onclick: () => select(child, { scroll: true }) },
      h('span', {}, child.name),
      h('span', { class: 'sibling-meta' }, child.kind === 'paper' ? (hostOf(child.paper.url) || 'Paper') : countLabel(child))))));

  const pathSection = node => section('Where it sits', h('ol', { class: 'leaf-path' },
    [...ancestors(node), node].map((n, i, all) => {
      const here = i === all.length - 1;
      return h('li', { class: here ? 'here' : null },
        here ? h('span', {}, n.name) : h('button', { type: 'button', onclick: () => select(n, { scroll: true }) }, n.name),
        n.description && !here ? h('span', { class: 'path-note' }, n.description) : null);
    })));

  // A paper in a list: number, title (opens its node), task, tags, site and every place it is filed.
  const paperCard = (paper, i, list) => h('article', { class: 'paper-card' },
    list.length > 1 ? h('span', { class: 'paper-number' }, String(i + 1).padStart(2, '0')) : null,
    h('div', {},
      h('h3', { class: 'paper-title' }, paper.url
        ? h('a', { href: paper.url, target: '_blank', rel: 'noopener noreferrer' }, paper.title)
        : paper.title),
      paper.task ? h('p', { class: 'paper-task' }, paper.task) : null,
      paper.tags.length ? tagChips(paper.tags) : null,
      h('p', { class: 'paper-meta' },
        paper.url ? h('span', {}, hostOf(paper.url)) : null,
        h('span', { class: 'paper-places' }, 'In ',
          paper.nodes.map((n, k) => [k ? ' · ' : null,
            h('button', { type: 'button', class: 'paper-topic', title: 'Show this paper on the map', onclick: () => select(n, { scroll: true }) },
              pathName(n.parent))])))));

  const paperDrawer = node => {
    const paper = paperIndex.get(node.paper.key);
    const others = paper.nodes.filter(n => n !== node);
    return {
      title: paper.title,
      crumbs: ancestors(node).slice(1).map(n => n.name),
      meta: ['Paper', hostOf(paper.url)].filter(Boolean).join(' · '),
      body: [
        paper.url ? h('section', {}, h('a', { class: 'paper-open', href: paper.url, target: '_blank', rel: 'noopener noreferrer' }, 'Open paper ↗')) : null,
        paper.task ? section('Task', h('p', { class: 'problem-text' }, paper.task)) : null,
        paper.tags.length ? section('Tags', tagChips(paper.tags)) : null,
        paper.notes?.length ? section('Notes', h('ul', { class: 'note-list' }, paper.notes.map(n => h('li', {}, n)))) : null,
        pathSection(node),
        others.length ? section('Also filed under', h('ul', { class: 'sibling-list' }, others.map(n => h('li', {},
          h('button', { type: 'button', onclick: () => select(n, { scroll: true }) }, h('span', {}, pathName(n.parent))))))) : null,
      ],
    };
  };

  const headingDrawer = node => {
    const kids = kidsOf(node);
    const topics = kids.filter(c => c.kind !== 'paper');
    const papers = kids.filter(c => c.kind === 'paper');
    const siblings = node.parent ? kidsOf(node.parent).filter(c => c !== node && c.kind !== 'paper') : [];
    const kind = node.depth === 0 ? 'Overview' : node.depth === 1 ? 'Area' : 'Topic';
    const tagsHere = [...new Set([...node.paperKeys].flatMap(k => paperIndex.get(k).tags.map(tagKey)))].map(tagLabel)
      .sort((a, b) => a.localeCompare(b));
    return {
      title: node.name,
      crumbs: ancestors(node).slice(1).map(n => n.name),
      meta: [kind, countLabel(node)].join(' · '),
      body: [
        node.description ? section('About', h('p', { class: 'problem-text' }, node.description)) : null,
        topics.length ? section(node.depth === 0 ? plural(topics.length, 'Area') : plural(topics.length, 'Sub-topic'), childList(topics)) : null,
        papers.length ? section(plural(papers.length, 'Paper'),
          h('div', { class: 'paper-list' }, papers.map((c, i, list) => paperCard(paperIndex.get(c.paper.key), i, list)))) : null,
        !kids.length ? h('p', { class: 'path-note' }, 'Nothing filed here yet.') : null,
        tagsHere.length ? section(node.depth === 0 ? 'All tags' : 'Tags in this branch', tagChips(tagsHere)) : null,
        node.depth > 0 ? pathSection(node) : null,
        siblings.length ? section(`Also under ${node.parent.name}`, childList(siblings)) : null,
      ],
    };
  };

  let drawerView = null; // what the drawer shows, so tag changes can redraw it: a node id or 'all'

  const openDrawer = ({ title, crumbs, meta, hue, body }, hash, { keepScroll = false } = {}) => {
    const scrollTop = drawer.scrollTop;
    drawer.hidden = false;
    drawer.style.setProperty('--hue', hue);
    $('breadcrumbs').replaceChildren(...crumbs.map(c => h('span', {}, c)));
    $('selected-title').textContent = title;
    $('selected-meta').textContent = meta;
    $('drawer-body').replaceChildren(...body.filter(Boolean));
    if (hash != null) history.replaceState(null, '', hash);
    if (keepScroll) { drawer.scrollTop = scrollTop; return; }
    drawer.scrollTop = 0;
    $('selected-title').focus({ preventScroll: true });
  };

  // Opens a node's drawer. Opening a branch also opens it on the map, so its children show.
  const select = (node, { scroll = false, updateHash = true } = {}) => {
    state.selectedId = node.id;
    drawerView = node.id;
    ancestors(node).forEach(a => state.expanded.add(a.id));
    if (kidsOf(node).length) state.expanded.add(node.id);
    if (beforeSearch) ancestors(node).concat(node).forEach(a => beforeSearch.add(a.id));
    const view = node.kind === 'paper' ? paperDrawer(node) : headingDrawer(node);
    openDrawer({ ...view, hue: node.depth ? hueOf(node) : 195 }, updateHash ? (node.id ? `#/${node.id}` : '#/') : null);
    render();
    reveal(node, { force: scroll });
  };

  const allPapersView = () => {
    const papers = [...paperIndex.values()].filter(paperMatches);
    return {
      title: filterOn() ? 'Matching papers' : 'All papers',
      crumbs: [root.name],
      meta: filterOn() ? `${papers.length} of ${plural(paperIndex.size, 'paper')} · filtered by tag` : `${plural(papers.length, 'paper')} indexed`,
      hue: 195,
      body: [papers.length
        ? h('section', {}, h('div', { class: 'paper-list' }, papers.map(paperCard)))
        : h('p', { class: 'path-note' }, 'No paper matches the selected tags.')],
    };
  };

  const showAllPapers = ({ updateHash = true } = {}) => {
    state.selectedId = null;
    drawerView = 'all';
    openDrawer(allPapersView(), updateHash ? '#all-papers' : null);
    render();
  };

  // After a tag change: redraw the open drawer in place, or close it if its node left the map.
  const refreshDrawer = () => {
    if (drawer.hidden || drawerView == null) return;
    if (drawerView === 'all') { openDrawer(allPapersView(), null, { keepScroll: true }); return; }
    const node = byId.get(drawerView);
    if (!node || !isShown(node)) { closeDrawer({ refocus: false }); return; }
    const view = node.kind === 'paper' ? paperDrawer(node) : headingDrawer(node);
    openDrawer({ ...view, hue: node.depth ? hueOf(node) : 195 }, null, { keepScroll: true });
  };

  const closeDrawer = ({ refocus = true } = {}) => {
    if (drawer.hidden) return;
    const id = state.selectedId;
    drawer.hidden = true;
    drawerView = null;
    state.selectedId = null;
    history.replaceState(null, '', location.pathname + location.search);
    render();
    if (refocus && id != null) nodeEl(id)?.querySelector('.mind-main')?.focus({ preventScroll: true });
  };

  const restoreFromHash = () => {
    if (location.hash === '#all-papers') { showAllPapers({ updateHash: false }); return; }
    if (!location.hash.startsWith('#/')) return;
    const node = byId.get(decodeURIComponent(location.hash.slice(2)));
    if (!node) return;
    select(node, { updateHash: false });
    requestAnimationFrame(() => reveal(node));
  };

  // ---------- fullscreen ----------
  // Uses the browser's Fullscreen API when available; otherwise (e.g. iPhone Safari) the explorer
  // is pinned over the whole window with CSS. Either way the map grows to fill the space.
  const explorer = $('explorer');
  const fsButton = $('fullscreen');
  const isFullscreen = () => explorer.classList.contains('is-fullscreen');
  const setFullscreenUI = on => {
    explorer.classList.toggle('is-fullscreen', on);
    document.documentElement.classList.toggle('taxonomy-fullscreen', on);
    fsButton.setAttribute('aria-pressed', String(on));
    fsButton.querySelector('.fs-label').textContent = on ? 'Exit' : 'Fullscreen';
    fsButton.title = on ? 'Exit fullscreen (Esc)' : 'Fullscreen (F)';
    if (root) requestAnimationFrame(render);
  };
  const enterFullscreen = async () => {
    setFullscreenUI(true);
    try { await explorer.requestFullscreen?.({ navigationUI: 'hide' }); } catch { /* CSS fallback stays on */ }
  };
  const exitFullscreen = async () => {
    if (document.fullscreenElement) { try { await document.exitFullscreen(); } catch { /* ignore */ } }
    setFullscreenUI(false);
  };
  fsButton.addEventListener('click', () => (isFullscreen() ? exitFullscreen() : enterFullscreen()));
  // Leaving native fullscreen with the browser's own Esc/gesture also leaves our mode.
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isFullscreen()) setFullscreenUI(false);
  });

  // ---------- controls ----------
  $('all-papers').addEventListener('click', () => showAllPapers());
  $('tag-mode').addEventListener('click', () => { state.tagMode = state.tagMode === 'any' ? 'all' : 'any'; applyTagFilter(); });
  $('tag-clear').addEventListener('click', () => { state.tags.clear(); applyTagFilter(); });
  toggleAll.addEventListener('click', () => setAll(toggleAll.textContent === 'Expand all'));
  search.addEventListener('input', () => runSearch(search.value));
  $('zoom-in').addEventListener('click', () => setZoom(state.zoom + 0.12));
  $('zoom-out').addEventListener('click', () => setZoom(state.zoom - 0.12));
  $('fit-map').addEventListener('click', fitMap);
  $('close-drawer').addEventListener('click', () => closeDrawer());
  $('copy-link').addEventListener('click', async event => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(location.href);
      button.textContent = 'Link copied';
    } catch {
      button.textContent = 'Copy unavailable';
    }
    setTimeout(() => { button.textContent = 'Copy section link'; }, 1800);
  });
  // On the map, Enter/Space open a node's details; → / + open a branch and ← / − close it.
  nodesLayer.addEventListener('keydown', event => {
    const el = event.target.closest('.mind-node');
    if (!el || !event.target.classList.contains('mind-main')) return;
    const node = byId.get(el.dataset.id);
    const open = state.expanded.has(node.id);
    if (['ArrowRight', '+', '='].includes(event.key) && kidsOf(node).length && !open) { event.preventDefault(); toggle(node); }
    if (['ArrowLeft', '-'].includes(event.key) && open) { event.preventDefault(); toggle(node); }
  });
  document.addEventListener('keydown', event => {
    const typing = ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if (event.key === '/' && !typing) { event.preventDefault(); search.focus(); }
    if ((event.key === 'f' || event.key === 'F') && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      if (isFullscreen()) exitFullscreen(); else enterFullscreen();
      return;
    }
    if (event.key === 'Escape' && !drawer.hidden) { closeDrawer(); return; }
    if (event.key === 'Escape' && isFullscreen() && !document.fullscreenElement && document.activeElement !== search) { exitFullscreen(); return; }
    if (event.key === 'Escape' && document.activeElement === search) { search.value = ''; runSearch(''); search.blur(); }
  });
  window.addEventListener('hashchange', restoreFromHash);
  window.addEventListener('resize', () => { if (root) render(); });

  // ---------- load ----------
  const load = url => fetch(url, { cache: 'no-cache' })
    .then(response => { if (!response.ok) throw new Error(`${url.split('/').pop()}: HTTP ${response.status}`); return response.text(); });
  Promise.all([load(HEADINGS_SOURCE), load(PAPERS_SOURCE)])
    .then(([markdown, papersCsv]) => {
      root = parse(markdown);
      addCsvPapers(root, papersCsv);
      root.id = '';
      index(root, null, -1);

      // every paper once, with each place it is filed; tags are merged across places
      paperIndex = new Map();
      byId.forEach(node => {
        if (node.kind !== 'paper') return;
        const { key } = node.paper;
        if (!paperIndex.has(key)) paperIndex.set(key, { ...node.paper, tags: [], nodes: [] });
        const entry = paperIndex.get(key);
        entry.nodes.push(node);
        if (!entry.url && node.paper.url) entry.url = node.paper.url;
        if (!entry.task && node.paper.task) entry.task = node.paper.task;
        node.paper.tags.forEach(t => { if (!entry.tags.some(x => tagKey(x) === tagKey(t))) entry.tags.push(t); });
      });
      byId.forEach(node => { if (node.kind === 'paper') node.paper.tags = paperIndex.get(node.paper.key).tags; });
      tagNames = new Map();
      paperIndex.forEach(p => p.tags.forEach(t => {
        const key = tagKey(t);
        if (!tagNames.has(key)) tagNames.set(key, { name: t, count: 0 });
        tagNames.get(key).count += 1;
      }));

      let topics = 0;
      byId.forEach(n => { if (n.depth > 1 && n.kind === 'heading') topics += 1; });
      $('taxonomy-stats').textContent = [
        plural(root.children.filter(c => c.kind === 'heading').length, 'area'),
        plural(topics, 'topic'),
        plural(paperIndex.size, 'paper'),
        tagNames.size ? plural(tagNames.size, 'tag') : null,
      ].filter(Boolean).join(' · ');
      $('all-papers').hidden = paperIndex.size === 0;
      state.expanded.add('');
      renderTagBar();
      render();
      restoreFromHash();
    })
    .catch(error => {
      empty.hidden = false;
      empty.textContent = `Couldn't load the taxonomy (${error.message}). If you opened this file directly, serve the folder over HTTP instead.`;
    });
})();
