# Metacognition in LLMs Taxonomy

## Self-Control
> Planning or Modifying process or component
### Planning
*  SELF-DISCOVER: Large Language Models Self-Compose Reasoning Structures
    - Task: Plan types of reasoning for a task
    - Source: https://proceedings.neurips.cc/paper_files/paper/2024/hash/e41efb03e20ca3c231940a3c6917ef6f-Abstract-Conference.html
*  TRIAGE: Evaluating Prospective Metacognitive Control in LLMs under Resource Constraints
    - Task: Prospective control, plan for task before execution
    - Source: https://neurips.cc/virtual/2026/poster/139419
### Modifying
*  CLMC: Code-Level Metacognition for LLM Agents
    - Task: Self-monitoring and control, system-level for agentic modules
    - Source: https://ieeexplore.ieee.org/abstract/document/11415858
*  Language Models Are Capable of Metacognitive Monitoring and Control of Their Internal Activations
    - Task: Self-monitoring and control, internal activations
    - Source: https://proceedings.neurips.cc/paper_files/paper/2025/hash/56a225639da77e8f7c0409f6d5ba996b-Abstract-Conference.html

## Self-Monitoring
> Assessing capability or process
### Process
*  CLMC: Code-Level Metacognition for LLM Agents
    - Task: Self-monitoring and control, system-level for agentic modules
    - Source: https://ieeexplore.ieee.org/abstract/document/11415858
*  Language Models Are Capable of Metacognitive Monitoring and Control of Their Internal Activations
    - Task: Self-monitoring and control, internal activations
    - Source: https://proceedings.neurips.cc/paper_files/paper/2025/hash/56a225639da77e8f7c0409f6d5ba996b-Abstract-Conference.html
*  Implementation of a Metacognition Framework for Self-Awareness and Self-Regulation in Ensembles of LLMs
    - Task: Self-monitoring, internal activations
    - Source: https://dl.acm.org/doi/abs/10.1145/3774905.3793124
*  ReMA: Learning to Meta-think for LLMs with Multi-Agent Reinforcement Learning
    - Task: Monitoring other reasoning, MAS
    - Source: https://papers.nips.cc/paper_files/paper/2025/file/b83514e453ff03741a5fb3e5e49f709b-Paper-Conference.pdf
### Capability
#### Self-Awareness
> How confident or uncertain am I?
* Assessing Perceptual Metacognition in Vision-Language Models
    - Task: Perceptual monitoring, confidence as proxy
    - Source: https://escholarship.org/uc/item/6xk941fr
* Reusable Uncertainty Representations Support Metacognitive Behavior in Llama-3.3-70B
    - Task: Uncertainty monitoring, confidence as proxy
    - Source: https://icml.cc/virtual/2026/79301
* Predictive metacognition: a neuro-computational framework for self-monitoring in large language models
    - Task: Self-monitoring, confidence as proxy
    - Source: https://www.nature.com/articles/s41598-026-54840-2
* LLMs Show No Signs Of Individuated Metacognition
    - Task: Self-evaluation, confidence as proxy
    - Source: https://neurips.cc/virtual/2026/poster/148364
* Metacognition of ChatGPT in confidence judgements
    - Task: Uncertainty monitoring, confidence as proxy
    - Source: https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1694192/full
* Evidence for Limited Metacognition in LLMs
    - Task: self-awareness, confidence as proxy
    - Source: https://proceedings.iclr.cc/paper_files/paper/2026/hash/fb1b96eda4282f137f9a9953a4db2d74-Abstract-Conference.html
* Large Language Models Have Intrinsic Meta-Cognition, but Need a Good Lens
    - Task: Self-evaluation, confidence as proxy for reasoning step correctness
    - Source: https://aclanthology.org/2025.emnlp-main.171/
#### Self-Knowledge
> Do I have required knowledge?
* Fine-Tuning Language Models to Know What They Know
    - Task: Self-knowledge at output level
    - Source: https://neurips.cc/virtual/2026/poster/149889
## Self-Reflection
> Generating actionable feedback
### Self-Improvement
> Improving with feedback
* Learn Like Humans: Use Meta-cognitive Reflection for Efficient Self-Improvement
    - Task: Efficient self improvement
    - Source: https://aclanthology.org/2026.acl-long.1329/
* Beyond Meta-Reasoning: Metacognitive Consolidation for Self-Improving LLM Reasoning
    - Task: Self-reflection, self-improvement
    - Source: https://aclanthology.org/2026.acl-long.1095/

## Introspection
> Building one's representational model
### Belief Modelling
* Me, Myself, and $\pi$ : Evaluating and Explaining LLM Introspection
    - Task: Introspection as prediction of outputs. Uses policy or activations
    - Source: https://iclr.cc/virtual/2026/10020769

## Meta-Reasoning
> Reasoning about reasoning (or thinking)
### Strategy Optimization
* MP: Endowing Large Language Models with Lateral Thinking
    - Task: Metareasoning, strategy optimization
    - Source: https://ojs.aaai.org/index.php/AAAI/article/view/34514
### Staged Reasoning
* MetaScale: Test-Time Scaling with Evolving Meta-Thoughts
    - Task: Adaptive thinking strategies tailored to each task
    - Source: https://aclanthology.org/2026.findings-acl.574/
* Answering Questions by Meta-Reasoning over Multiple Chains of Thought
    - Task: Staged reasoning, multiple reasoning chains as evidence for final reasoning
    - Source: https://aclanthology.org/2023.emnlp-main.364/
### Step Optimization
#### Efficient Problem-Solving
* RLVMR: Reinforcement Learning with Verifiable Meta-Reasoning Rewards for Robust Long-Horizon Agents
    - Task: Rewarding verifiable, meta-reasoning behaviors
    - Source: https://proceedings.iclr.cc/paper_files/paper/2026/hash/baa41b7368408670c6a14e06a04420d9-Abstract-Conference.html
* Meta-Reasoner: Dynamic Guidance for Optimized Inference-time Reasoning in Large Language Models
    - Task: Dynamically adapting reasoning strategies in real-time
    - Source: https://aclanthology.org/2026.findings-acl.649/
#### Cost-Aware
* Rational Metareasoning for Large Language Models
    - Task: Cost-optimized reasoning
    - Source: https://arxiv.org/pdf/2410.05563
### Error Localization
* MR-GSM8K: A Meta-Reasoning Benchmark for Large Language Model Evaluation
    - Task: Error localization and analysis, 1st error step
    - Source: https://proceedings.iclr.cc/paper_files/paper/2025/hash/fc0b0e6ac2da44d5839b13f90625b357-Abstract-Conference.html
* MR-Ben: A Meta-Reasoning Benchmark for Evaluating System-2 Thinking in LLMs
    - Task: Error localization and analysis, 1st error step
    - Source: https://proceedings.neurips.cc/paper_files/paper/2024/hash/d81cb1f4dc6e13aeb45553f80b3d6837-Abstract-Conference.html
* AutoCrit: A Meta-Reasoning Framework for Self-Critique and Iterative Error Correction in LLM Chains-of-Thought
    - Task: Error identification and correction
    - Source: https://ieeexplore.ieee.org/abstract/document/11336788

