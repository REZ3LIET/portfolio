<!-- Headings and their meanings for the main map on pages/metacognition-taxonomy.html.
     "#" is the title, "##" an area (heading 1 in the CSV), "###" heading 2, "####" and deeper (any number of "#") heading 3+.
     A "> " line under a heading is its meaning. The order here is the order on the map.
     Papers live in metacognition-papers.csv (one row per paper).
     "What sets it apart / Strengths / Limits" live in metacognition-compare.csv. Its ids are built from the heading
     names, so renaming a heading here means changing its id there (and its name in the papers CSV) too. -->

# Meta-Tasks in LLMs (self-only)
> Meta-Cognition or Meta-Reasoning

## Monitoring
> Observing and reasoning about cognitive task
### Assessment
> Judging how good the model's own work is, such as whether an answer or a step is right
#### Output
> Judging the final answer as a whole
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Failure Prediction from Effort & Ability Ratings
> Predicting whether the model will fail from how it rates its own effort, ability and confidence
####### Evaluation
> Papers that measure or explain it
###### Self-Verification Training with RL
> Training one model to solve problems and check its own answers, using reinforcement learning
####### Method
> Papers that propose a way to do it
###### Backward Answer Verification
> Checking an answer by putting it back into the problem and working backwards
####### Method
> Papers that propose a way to do it
###### Correctness Signals from Internal States
> Reading hidden states or expert routing to tell whether an answer is right
####### Method
> Papers that propose a way to do it
####### Evaluation
> Papers that measure or explain it
###### Sycophantic Hallucination Detection
> Spotting wrong maths answers caused by agreeing with the user
####### Method
> Papers that propose a way to do it
#### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), judged mainly on the steps rather than the answer
##### LLM
> A single large language model, prompted or fine-tuned directly
###### First-Error Localization & Analysis
> Finding the first wrong step in a worked solution and explaining the mistake
####### Evaluation
> Papers that measure or explain it
###### Step-Level Analysis
> Judging the model's own reasoning one step at a time, by checking each step or reading signals such as perplexity
####### Method
> Papers that propose a way to do it
####### Evaluation
> Papers that measure or explain it
###### Calibrated Reasoning Training
> Training a model to reason well and to know when its reasoning can be trusted
####### Method
> Papers that propose a way to do it
###### Reliability of Assessment Capability
> Testing whether the ratings a model gives itself are stable and match what it can do
####### Evaluation
> Papers that measure or explain it
##### MAS
> Multi-agent system: several models or roles working together
###### Hierarchical Meta-Thinking with Multi-Agent RL
> One agent plans and oversees while another carries out the reasoning, both trained together
####### Method
> Papers that propose a way to do it
#### Knowledge
> Knowledge-based tasks (Memory, Awareness, Assessment), and judging how far the model's own abilities can be trusted
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Token-Level Reasoning Uncertainty
> Measuring how unsure the model is at each token, then combining this into one score for the answer
####### Method
> Papers that propose a way to do it
##### SLM
> Small language model
###### Self-Evaluation Distillation
> Teaching a small model to evaluate itself by learning from a large one
####### Method
> Papers that propose a way to do it
### Awareness
> Knowing one's own state: how sure the model is and what it can or can't do
#### Output
> Awareness of how uncertain an answer is
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Internal Uncertainty Directions
> Directions inside the model's activations that track how uncertain an answer is
####### Evaluation
> Papers that measure or explain it
#### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), and how sure the model is of its answers to them
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Confidence–Accuracy Tracking vs Humans
> Whether stated confidence rises and falls with accuracy, compared with people
####### Evaluation
> Papers that measure or explain it
#### Knowledge
> Knowledge-based tasks (Memory, Awareness, Assessment), and knowing what one can answer
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Confidence in Own Ability to Answer
> Whether a model can tell if it would answer a question correctly, and act on that
####### Evaluation
> Papers that measure or explain it
####### Method
> Papers that propose a way to do it
##### Agent
> A model that acts in an environment or uses tools
###### Tool-Need Awareness
> Knowing when its own knowledge is enough and when a tool is needed
####### Method
> Papers that propose a way to do it

## Control
> Reasoning about new directions/actions for cognitive task
### Prospective
> Deciding what to do before starting the task
#### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), planned before any attempt
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Task Triage under Token Budget
> Choosing which problems to attempt, in what order and with how many tokens, before starting
####### Evaluation
> Papers that measure or explain it
#### Knowledge
> Knowledge-based tasks (Memory, Awareness, Assessment), where general knowledge is prepared first
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Anticipatory Plans as Meta-Knowledge
> Writing an abstract plan before solving, so what is learned carries over to similar problems
####### Method
> Papers that propose a way to do it
### Inference-Time
> Changing course while the task is being solved
#### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), adjusted while solving
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Bandit-Guided Strategy Switching
> Choosing at each stage whether to continue, backtrack, switch approach or restart
####### Method
> Papers that propose a way to do it
###### Self-Evaluation-Guided Search
> Exploring several reasoning paths and using self-evaluation to choose which to follow
####### Method
> Papers that propose a way to do it
##### LRM
> Large reasoning model: an LLM trained to produce long reasoning
###### Early Exit from Overthinking
> Stopping the reasoning once the model is sure enough of its answer
####### Method
> Papers that propose a way to do it
###### Fast vs Slow Thinking Selection
> Choosing between a quick answer and full reasoning from how hard the task looks
####### Method
> Papers that propose a way to do it
###### Difficulty-Based Effort Allocation
> Setting how long to reason from how hard the model judges the problem to be
####### Method
> Papers that propose a way to do it
### Training
> Teaching the model beforehand to control how it solves a task
#### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), where the control is learned in training
##### LRM
> Large reasoning model: an LLM trained to produce long reasoning
###### Learned Early Exit
> Training a model so it stops reasoning sooner without being told to at answer time
####### Method
> Papers that propose a way to do it

## Reflection
> Updating meta-level information based on object-level feedback
### Improvement/Evolution
> LLM/Agent/MAS improves itself
#### Task-Level
> Task of LLM/Agent/MAS: improving how a given task is done
##### Agent
> A model that acts in an environment or uses tools
###### Code-Level Cognitive Module Refinement
> The agent rewrites the code of its own modules to raise its success rate
####### Method
> Papers that propose a way to do it
###### Tool-Use Error Detection & Repair
> Testing whether a model finds and fixes its own mistakes when calling tools
####### Evaluation
> Papers that measure or explain it
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Data Generation
> Producing and selecting the model's own training data
####### Distribution-Shift Data Filtering
> Dropping self-generated samples that are correct but stray too far from the real data
######## Method
> Papers that propose a way to do it
###### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), improved by reflecting through prompts
####### Metacognitive Prompting for Lateral Thinking
> Prompting the model to plan, monitor and reflect so it solves creative puzzles
######## Method
> Papers that propose a way to do it
####### Reflection without External Feedback
> Testing whether self-reflection helps when nothing outside tells the model it was wrong
######## Evaluation
> Papers that measure or explain it
###### Trustworthy
> Whether the model's confidence can still be trusted after it improves itself
####### Overconfidence & Calibration
> Measuring and reducing the overconfidence that builds up as a model revises its own answers
######## Method
> Papers that propose a way to do it
#### Architecture-Level
> Updating the architecture of LLM/Agent/MAS: its weights, memory, code or activations
##### Agent
> A model that acts in an environment or uses tools
###### Experience Memory from Past Trials
> Keeping lessons from earlier attempts so later attempts go better
####### Method
> Papers that propose a way to do it
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Activation
> Reading or steering the model's internal activations
####### Reporting & Controlling Own Activations
> Testing whether a model can describe and change its own activation patterns
######## Evaluation
> Papers that measure or explain it
####### Reflection-Frequency Steering
> Turning reflection up or down by pushing activations along a "reflection" direction
######## Evaluation
> Papers that measure or explain it
###### Token Generation
> Changing the next word as the model writes
####### Entropy-Triggered Token Correction
> Pausing at uncertain tokens to correct them before they are written
######## Method
> Papers that propose a way to do it
###### Training Method
> Ways to retrain the model with its own outputs or judgements
####### RL with Self-Evaluation Reward
> The model scores its own answers and is trained by RL to raise that score
######## Method
> Papers that propose a way to do it
####### Evolution-Trajectory RL for Coding
> Training on sequences of earlier attempts and scores so the model learns to refine over many rounds
######## Method
> Papers that propose a way to do it
####### Self-Play Proxy Tasks with Verifiable Rewards
> Turning open-ended tasks into a game whose outcome can be checked, and training on the result
######## Method
> Papers that propose a way to do it
####### Self-Verification Sharpening
> Using the model as its own checker in training so good answers become more likely
######## Method
> Papers that propose a way to do it
####### Pairwise Preference Optimization
> Aligning the model by having it learn from comparing pairs of answers
######## Method
> Papers that propose a way to do it
####### Self-Consistent CoT Fine-Tuning
> Fine-tuning on the model's own reasoning when several attempts agree on the answer
######## Method
> Papers that propose a way to do it
####### Self-Invented Model Merging
> The model writes its own algorithms for merging models, then learns from the ones that work
######## Method
> Papers that propose a way to do it
###### Training Pipeline
> Studying what self-improvement training does to a model
####### Self-Improvement Reversal
> Checking whether a model that scores higher has lost other abilities
######## Evaluation
> Papers that measure or explain it
####### Generation–Verification Gap
> Measuring how much better a model is at checking answers than at producing them
######## Evaluation
> Papers that measure or explain it
##### LRM
> Large reasoning model: an LLM trained to produce long reasoning
###### Training Method
> Ways to retrain a reasoning model with its own solutions
####### Data Balancing & Overthinking Filtering
> Collecting more solutions to hard questions and dropping needlessly long ones
######## Method
> Papers that propose a way to do it
##### MAS
> Multi-agent system: several models or roles working together
###### Multi-Agent Fine-Tuning for Diverse Reasoning
> Training several copies of one model on each other's outputs so each specializes
####### Method
> Papers that propose a way to do it
###### Structured Reflection
> Reflecting in set steps and turning the lessons into instructions
####### Principle & Procedure Reflection
> Learning rules to avoid errors and steps that lead to success, in a single pass
######## Method
> Papers that propose a way to do it
##### SLM
> Small language model
###### Capability Study
> Testing whether small models can improve themselves at all
####### Hint-Based Self-Correction Test
> Giving a small model its own hint about a wrong answer and letting it try again
######## Evaluation
> Papers that measure or explain it
###### Self-Generated Reflection Dataset
> Training small models on reflections they wrote themselves
####### Method
> Papers that propose a way to do it
##### VLM
> Vision-language model: handles images and text
###### Training Method
> Ways to retrain a vision-language model to reason more carefully
####### Forced Rethinking in RL
> Adding a "rethink" cue during RL training so the model reviews its own answer
######## Method
> Papers that propose a way to do it
