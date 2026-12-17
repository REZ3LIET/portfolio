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
###### Correctness Signals from Internal States
> Reading how confidently the model picks its internal experts to tell whether an answer is right
####### Method
> Papers that propose a way to do it
#### Reasoning Trace
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), split by when the model judges its reasoning: during or after
##### During Reasoning
> Judging its steps while the reasoning is being written
###### LLM
> A single large language model, prompted or fine-tuned directly
####### Step-Level Analysis
> Judging each step as the reasoning unfolds, from stated confidence or signals such as perplexity
######## Evaluation
> Papers that measure or explain it
##### Post-Reasoning
> Judging the reasoning once it is complete
###### LLM
> A single large language model, prompted or fine-tuned directly
####### First-Error Localization & Analysis
> Finding the first wrong step in a worked solution and explaining the mistake
######## Evaluation
> Papers that measure or explain it
####### Correctness Signals from Internal States
> Reading how the model's hidden states change as it reasons to tell whether the result is right
######## Method
> Papers that propose a way to do it
######## Evaluation
> Papers that measure or explain it
####### Sycophantic Hallucination Detection
> Spotting wrong maths reasoning caused by agreeing with the user
######## Method
> Papers that propose a way to do it
####### Reliability of Assessment Capability
> Testing whether the confidence a model gives its own reasoning can be trusted
######## Evaluation
> Papers that measure or explain it
#### Knowledge
> Knowledge-based tasks (Memory, Awareness, Assessment), and judging how far the model's own abilities can be trusted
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
###### Predicted vs Actual Success
> Comparing the chance of success a model gives itself with how often it succeeds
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
> Whether a model can tell what it is able to do
####### Evaluation
> Papers that measure or explain it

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
> Knowledge-based tasks (Memory, Awareness, Assessment), where the model first judges what it knows
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Confidence-Based Answering & Routing
> Judging whether it can answer, then answering, passing the question on or getting help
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
###### Answer Selection by Self-Checking
> Checking several candidate answers and using the results to choose or weight them
####### Method
> Papers that propose a way to do it
###### Entropy-Triggered Token Correction
> Pausing at uncertain tokens to correct them before they are written
####### Method
> Papers that propose a way to do it
###### Self-Monitored Rollback
> Watching the text as it is written, going back to where it went wrong and writing it again
####### Method
> Papers that propose a way to do it
###### Metacognitive Prompting for Lateral Thinking
> Prompting the model to plan, monitor and reflect so it solves creative puzzles
####### Method
> Papers that propose a way to do it
###### Step-by-Step Critique & Repair
> Checking each step while solving, and fixing mistakes before they spread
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
##### MAS
> Multi-agent system: several models or roles working together
###### Hierarchical Meta-Thinking with Multi-Agent RL
> One agent plans and oversees while another carries out the reasoning, both trained together
####### Method
> Papers that propose a way to do it
#### Activation
> Reading or steering the model's internal activations while it solves
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Reporting & Controlling Own Activations
> Testing whether a model can describe and change its own activation patterns
####### Evaluation
> Papers that measure or explain it
###### Reflection-Frequency Steering
> Turning reflection up or down by pushing activations along a "reflection" direction
####### Evaluation
> Papers that measure or explain it
###### Metacognitive Activation Steering
> Adding "planning", "monitoring" and "reflection" directions to the model's activations while it solves
####### Method
> Papers that propose a way to do it
### Post-Answer Revision
> Judging a finished answer and revising it, without keeping a lesson for later tasks
#### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), revised after a first answer
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Reflection without External Feedback
> Testing whether self-reflection helps when nothing outside tells the model it was wrong
####### Evaluation
> Papers that measure or explain it
###### Overconfidence & Calibration
> Measuring and reducing the overconfidence that builds up as a model revises its own answers
####### Evaluation
> Papers that measure or explain it
###### Verify-Then-Correct Loop
> Checking a finished answer, or several, and correcting what fails the check
####### Method
> Papers that propose a way to do it
###### Uncertainty-Scheduled Reflection
> Using the model's own uncertainty to decide whether, and how often, to look back and revise
####### Method
> Papers that propose a way to do it
###### Self-Assessed Short Drafts
> Writing a short draft of the reasoning, then reviewing and tightening it in a second round
####### Method
> Papers that propose a way to do it
##### SLM
> Small language model
###### Hint-Based Self-Correction Test
> Giving a small model its own hint about a wrong answer and letting it try again
####### Evaluation
> Papers that measure or explain it
##### Agent
> A model that acts in an environment or uses tools
###### Tool-Use Error Detection & Repair
> Testing whether a model finds and fixes its own mistakes when calling tools
####### Evaluation
> Papers that measure or explain it
### Training
> Teaching the model beforehand to control how it solves a task
#### Reasoning
> Reasoning-based tasks (Planning, Decision-Making, Problem-Solving), where the control is learned in training
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Verify-and-Correct Training
> Training the model step by step to check its own steps and correct what it finds wrong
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
##### LLM
> A single large language model, prompted or fine-tuned directly
###### Learning from Own Attempts
> Using earlier successes and failures to do better on the next attempt
####### Evaluation
> Papers that measure or explain it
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
###### Training Method
> Ways to retrain the model with its own outputs or judgements
####### Anticipatory Plans as Meta-Knowledge
> Writing an abstract plan before solving, so what is learned carries over to similar problems
######## Method
> Papers that propose a way to do it
####### Evolution-Trajectory RL for Coding
> Training on sequences of earlier attempts and scores so the model learns to refine over many rounds
######## Method
> Papers that propose a way to do it
####### Self-Invented Model Merging
> The model writes its own algorithms for merging models, then learns from the ones that work
######## Method
> Papers that propose a way to do it
####### Calibrated Reasoning Training
> Training a model to reason well and to know when its reasoning can be trusted
######## Method
> Papers that propose a way to do it
####### Progressive Confidence Training
> Training a model to build up its confidence as it reasons instead of settling on an answer early
######## Method
> Papers that propose a way to do it
####### Self-Verification Training with RL
> Training one model to solve problems and to judge its own answers or reasoning, using reinforcement learning
######## Method
> Papers that propose a way to do it
####### Verify-and-Correct Training
> Training the model to check its own answer or steps and correct what it finds wrong
######## Method
> Papers that propose a way to do it
####### Critique-and-Refine Training
> Training the model to write a useful critique of its own reasoning, then refine it
######## Method
> Papers that propose a way to do it
##### LRM
> Large reasoning model: an LLM trained to produce long reasoning
###### Difficulty-Based Effort Allocation
> Setting how long to reason from how hard the model judges the problem to be
####### Method
> Papers that propose a way to do it
###### Learned Early Exit
> Training a model so it stops reasoning sooner without being told to at answer time
####### Method
> Papers that propose a way to do it
##### MAS
> Multi-agent system: several models or roles working together
###### Structured Reflection
> Reflecting in set steps and turning the lessons into instructions
####### Principle & Procedure Reflection
> Learning rules to avoid errors and steps that lead to success, in a single pass
######## Method
> Papers that propose a way to do it
##### SLM
> Small language model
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
