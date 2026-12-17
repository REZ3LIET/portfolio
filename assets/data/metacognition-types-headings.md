<!-- Headings and their meanings for the first map on pages/metacognition-taxonomy.html: papers sorted by type of meta-task.
     Types: Monitoring, Monitoring + Control, Monitoring + Reflection, Monitoring + Control + Reflection.
       Monitoring: does the model judge its own thinking?
       Control:    does that judgement change what it does on the current task?
       Reflection: does it update and keep what it knows about its own thinking, or how it thinks?
     Levels: type > target > problem > sub-problem > solution > Method or Evaluation. The problem names are shared by all types.
     Same format as metacognition-headings.md. Papers: metacognition-types-papers.csv. Comparisons: metacognition-types-compare.csv
     (its ids are built from the heading names, so renaming a heading here means changing both files too). -->

# Types of Meta-Tasks in LLMs (self-only)
> Meta-Cognition or Meta-Reasoning, sorted by which parts a paper uses: monitoring, control and reflection

## Monitoring
> The model judges its own thinking, and the paper stops at that judgement
### Output
> Judging the final answer as a whole
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Overconfidence
> The model is surer of its answers than it should be
###### Failure Prediction from Effort & Ability Ratings
> Predicting whether the model will fail from how it rates its own effort, ability and confidence
####### Evaluation
> Papers that measure or explain it
###### Correctness Signals from Internal States
> Reading how confidently the model picks its internal experts to tell whether an answer is right
####### Method
> Papers that propose a way to do it
###### Predicted vs Actual Success
> Comparing the chance of success a model gives itself with how often it succeeds
####### Evaluation
> Papers that measure or explain it
##### Weak Self-Verification
> The model solves problems better than it checks its own work
###### Self-Verification Training with RL
> Training one model to solve problems and check its own final answers, treated as two goals
####### Method
> Papers that propose a way to do it
##### Mismatched External Verifier
> An outside reward model does not match the model it scores, so it helps little
###### Self-Verification Training with RL
> Training one model to both answer and check, so no outside reward model is needed
####### Method
> Papers that propose a way to do it
##### Unclear Source of the Signal
> It is unclear what a model's confidence or correctness signal is based on, or where inside the model it sits
###### Internal Uncertainty Directions
> Directions inside the model's activations that track how uncertain an answer is
####### Evaluation
> Papers that measure or explain it
### During Reasoning
> Judging its steps while the reasoning is being written
#### Reasoning Error
> Steps go wrong, errors add up, or the reasoning follows a bad path, so the model checks and corrects course
##### Unjustified Steps
> Long reasoning contains logical gaps and leaps that nothing in it supports
###### Progressive Confidence Training
> Training a model to build up its confidence as it reasons instead of settling on an answer early
####### Method
> Papers that propose a way to do it
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Missing Step-Level Signal
> Most self-evaluation scores the whole answer, so it cannot show which step is wrong
###### Step-Level Analysis
> Judging each step as the reasoning unfolds, from stated confidence or signals such as perplexity
####### Evaluation
> Papers that measure or explain it
### Post-Reasoning
> Judging the reasoning once it is complete
#### Reasoning Error
> Steps go wrong, errors add up, or the reasoning follows a bad path, so the model checks and corrects course
##### Sycophantic Hallucination
> The model reasons its way to a wrong answer because it agrees with the user's mistaken view
###### Sycophantic Hallucination Detection
> Spotting wrong maths reasoning caused by agreeing with the user
####### Method
> Papers that propose a way to do it
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Overconfidence
> The model is surer of its answers than it should be
###### Calibrated Reasoning Training
> Training a model to reason well and to know when its reasoning can be trusted
####### Method
> Papers that propose a way to do it
###### Reliability of Assessment Capability
> Testing whether looking back over its own reasoning makes a model less overconfident
####### Evaluation
> Papers that measure or explain it
##### Weak Self-Verification
> The model solves problems better than it checks its own work
###### Self-Verification Training with RL
> Training one model to solve problems and critique its own solutions, using reinforcement learning
####### Method
> Papers that propose a way to do it
##### No Verification Signal at Test Time
> Once training ends, nothing tells the model whether its answer is right, and adding a separate check is slow
###### Self-Verification Training with RL
> Training the model so that a score read from its last token shows how good its reasoning is
####### Method
> Papers that propose a way to do it
##### Unclear Answer Reliability
> Answer quality varies, so it is hard to tell which answers to trust, especially in multi-step reasoning
###### Correctness Signals from Internal States
> Reading how the model's hidden states change as it reasons to tell whether the result is right
####### Method
> Papers that propose a way to do it
##### Unclear Source of the Signal
> It is unclear what a model's confidence or correctness signal is based on, or where inside the model it sits
###### Correctness Signals from Internal States
> Finding which layers and tokens show that an answer is right
####### Evaluation
> Papers that measure or explain it
##### Unknown Extent of Self-Monitoring
> It is not known how well models can judge themselves, so the ability is tested
###### Reliability of Assessment Capability
> Testing when the confidence a model gives its own reasoning can be trusted
####### Evaluation
> Papers that measure or explain it
###### Confidence–Accuracy Tracking vs Humans
> Whether stated confidence rises and falls with accuracy, compared with people
####### Evaluation
> Papers that measure or explain it
#### Evaluation Gap
> Benchmarks check only the final answer, so they miss how well a model reasons
##### Outcome-Only Benchmarks
> Tests that score only the final answer are saturating and say little about the reasoning
###### First-Error Localization & Analysis
> Finding the first wrong step in a worked solution and explaining the mistake
####### Evaluation
> Papers that measure or explain it
### Knowledge
> Judging how far the model's own abilities can be trusted
#### Reasoning Error
> Steps go wrong, errors add up, or the reasoning follows a bad path, so the model checks and corrects course
##### Errors Inherited from the Teacher
> A small model trained on a large one can pick up its flawed reasoning
###### Self-Evaluation Distillation
> Teaching a small model to evaluate itself by learning from a large one
####### Method
> Papers that propose a way to do it
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Unclear Source of the Signal
> It is unclear what a model's confidence or correctness signal is based on, or where inside the model it sits
###### Confidence in Own Ability to Answer
> Testing whether stated confidence is specific to each model or shared by all of them
####### Evaluation
> Papers that measure or explain it
## Monitoring + Control
> The model judges its own thinking and uses that judgement to change what it does on the current task
### Prospective
> Judging the task or itself first, then deciding what to do before starting
#### Reasoning Cost
> The model reasons or reflects longer than it needs to, so it judges when to stop or cut back
##### Overlong, Redundant Reasoning
> The reasoning runs on after it has done its job, which wastes time and can lower accuracy
###### Fast vs Slow Thinking Selection
> Choosing between a quick answer and full reasoning from how hard the task looks
####### Method
> Papers that propose a way to do it
##### Effort Not Matched to Difficulty
> The model spends as much reasoning on easy problems as on hard ones
###### Difficulty-Based Effort Allocation
> Setting how long to reason from how hard the model judges the problem to be
####### Method
> Papers that propose a way to do it
###### Task Triage under Token Budget
> Choosing which problems to attempt, in what order and with how many tokens, before starting
####### Evaluation
> Papers that measure or explain it
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Unclear Knowledge Boundary
> The model needs to know which questions it can answer before it starts
###### Confidence-Based Answering & Routing
> Estimating whether it can answer before writing anything, then answering, looking things up or thinking longer
####### Method
> Papers that propose a way to do it
##### Reliability of Self-Report
> What a model says about itself may only repeat text it was trained on, so it is weak evidence of self-knowledge
###### Confidence-Based Answering & Routing
> Testing whether models act on their own confidence when it pays to do so
####### Evaluation
> Papers that measure or explain it
#### Tool Overuse
> The model calls tools it does not need, which adds delay and errors
##### Indiscriminate Tool Calls
> The model calls tools without asking whether it needs them
###### Tool-Need Awareness
> Scoring how well the model knows its own limits, and calling a tool only when the score says so
####### Method
> Papers that propose a way to do it
##### Lack of Self-Awareness
> The agent does not know what it already knows, so it leans on tools
###### Tool-Need Awareness
> Training an agent to know when its own knowledge is enough
####### Method
> Papers that propose a way to do it
#### Limited Self-Improvement
> The model cannot easily improve itself: the way it learns is slow, costly or fixed by people
##### Missing Meta-Knowledge
> Self-made training data shows the steps but not the general approach that carries over to similar problems
###### Anticipatory Plans as Meta-Knowledge
> Writing an abstract plan before solving, so what is learned carries over to similar problems
####### Method
> Papers that propose a way to do it
### Inference-Time
> Changing course while the task is being solved
#### Reasoning Error
> Steps go wrong, errors add up, or the reasoning follows a bad path, so the model checks and corrects course
##### Error Accumulation
> One early mistake spreads through the steps that follow
###### Self-Evaluation-Guided Search
> Scoring each step and keeping only the most promising paths
####### Method
> Papers that propose a way to do it
###### Answer Selection by Self-Checking
> Checking candidate answers or their steps, and using the results to choose
####### Method
> Papers that propose a way to do it
###### Entropy-Triggered Token Correction
> Pausing at uncertain tokens to correct them before they are written
####### Method
> Papers that propose a way to do it
##### Poor Path Exploration
> The model commits to one path without looking ahead, backtracking or trying another
###### Bandit-Guided Strategy Switching
> Choosing at each stage whether to continue, backtrack, switch approach or restart
####### Method
> Papers that propose a way to do it
###### Self-Evaluation-Guided Search
> Exploring a tree of ideas, judging each one, and going back when a branch fails
####### Method
> Papers that propose a way to do it
##### Mistakes on Non-Linear Problems
> Even strong models slip on problems that cannot be solved in a straight line of steps
###### Answer Selection by Self-Checking
> Checking each step of several answers, then giving the sounder ones more weight in a vote
####### Method
> Papers that propose a way to do it
##### Harmful Reasoning
> The model can still reason its way to harmful behaviour, and safety trained into its weights is hard to change
###### Self-Monitored Rollback
> Watching the text as it is written, going back to where it went wrong and writing it again
####### Method
> Papers that propose a way to do it
#### Reasoning Cost
> The model reasons or reflects longer than it needs to, so it judges when to stop or cut back
##### Overlong, Redundant Reasoning
> The reasoning runs on after it has done its job, which wastes time and can lower accuracy
###### Early Exit from Overthinking
> Stopping the reasoning once the model is sure enough of its answer
####### Method
> Papers that propose a way to do it
##### Unreliable Stopping Rules
> Ways to stop early exist, but they rely on hand-made signs that are not reliable
###### Early Exit from Overthinking
> The model judges whether it has reasoned enough, and stops when it has
####### Method
> Papers that propose a way to do it
##### Stopping Too Early or Too Late
> Some reasoning ends before the right answer and some runs on past it
###### Early Exit from Overthinking
> Using the model's own confidence to decide whether to go on or stop
####### Method
> Papers that propose a way to do it
##### Costly Self-Reflection
> Looking back over its own reasoning costs a lot, and what drives it is poorly understood
###### Reflection-Frequency Steering
> Turning reflection up or down by pushing activations along a "reflection" direction
####### Evaluation
> Papers that measure or explain it
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Noisy Self-Evaluation
> The model's scores for its own reasoning are noisy and unstable, so they are a shaky guide for what to do next
###### Self-Evaluation Rewards for Tree Search
> Combining several noisy self-evaluation scores into a signal reliable enough to steer a search
####### Method
> Papers that propose a way to do it
##### Unclear Answer Reliability
> Answer quality varies, so it is hard to tell which answers to trust, especially in multi-step reasoning
###### Token-Level Reasoning Uncertainty
> Measuring how unsure the model is at each token, then combining this into one score for the answer
####### Method
> Papers that propose a way to do it
##### Untrained Meta-Thinking
> Training a single agent has no dedicated way to teach it to monitor and control its reasoning, so this works poorly
###### Hierarchical Meta-Thinking with Multi-Agent RL
> One agent plans and oversees while another carries out the reasoning, both trained together
####### Method
> Papers that propose a way to do it
##### Lack of Reasoning Awareness
> The model is not clearly aware of its own reasoning process, so it falls short on creative, lateral thinking
###### Metacognitive Prompting for Lateral Thinking
> Prompting the model to plan, monitor and reflect so it solves creative puzzles
####### Method
> Papers that propose a way to do it
##### Unknown Extent of Self-Monitoring
> Models only sometimes recognise the strategies behind their own behaviour, so how far this ability goes needs measuring
###### Reporting & Controlling Own Activations
> Testing whether a model can describe and change its own activation patterns
####### Evaluation
> Papers that measure or explain it
### Post-Answer Revision
> Judging a finished answer and revising it, without keeping a lesson for later tasks
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Self-Bias & Overconfidence
> Each round of self-revision can make the model favour its own earlier answer and grow more confident
###### Overconfidence & Calibration
> Measuring and reducing the overconfidence that builds up as a model revises its own answers
####### Method
> Papers that propose a way to do it
##### Unknown Extent of Self-Monitoring
> It is not known how well models can judge themselves, so the ability is tested
###### Tool-Use Error Detection & Repair
> Testing whether a model finds and fixes its own mistakes when calling tools
####### Evaluation
> Papers that measure or explain it
###### Reflection without External Feedback
> Testing whether self-reflection helps when nothing outside tells the model it was wrong
####### Evaluation
> Papers that measure or explain it
###### Hint-Based Self-Correction Test
> Giving a small model its own hint about a wrong answer and letting it try again
####### Evaluation
> Papers that measure or explain it
### Training
> Teaching the model beforehand to control how it solves a task
#### Reasoning Cost
> The model reasons or reflects longer than it needs to, so it judges when to stop or cut back
##### Overlong, Redundant Reasoning
> The reasoning runs on after it has done its job, which wastes time and can lower accuracy
###### Learned Early Exit
> Training a model so it stops reasoning sooner without being told to at answer time
####### Method
> Papers that propose a way to do it
## Monitoring + Reflection
> The model learns something about its own thinking and keeps it, without steering the current task
### Instructions
> What the model learns is written into the instructions it follows on later tasks
#### Limited Self-Improvement
> The model cannot easily improve itself: the way it learns is slow, costly or fixed by people
##### Costly Improvement Loops
> Learning from mistakes takes many repeated rounds, which costs a lot of computation
###### Lessons Kept as Instructions
> Turning its own failures into written guidance for later tasks
####### Method
> Papers that propose a way to do it
##### Closed Models Hard to Improve
> When only an API is available, the model itself cannot be changed where it does badly
###### Lessons Kept as Instructions
> Turning its own failures into written guidance for later tasks
####### Method
> Papers that propose a way to do it
### Architecture
> What the model learns changes its own code, modules or improvement method
#### Limited Self-Improvement
> The model cannot easily improve itself: the way it learns is slow, costly or fixed by people
##### Limits of Human Design
> People design how the model works or improves, so it cannot go beyond their ideas
###### Rewriting Own System
> Changing its own code, modules or improvement method based on feedback
####### Method
> Papers that propose a way to do it
## Monitoring + Control + Reflection
> The model judges its thinking, changes the current task, and keeps what it learned about itself
### Memory
> What the model learns is kept as notes it can read on the next attempt
#### Limited Self-Improvement
> The model cannot easily improve itself: the way it learns is slow, costly or fixed by people
##### Slow Learning from Trial and Error
> Learning from experience normally needs many samples and costly fine-tuning
###### Learning from Own Attempts
> Writing notes about what went wrong and reading them on the next attempt
####### Method
> Papers that propose a way to do it
### Knowledge
> What the model learns updates its view of what it can do
#### Feedback Quality
> Without external feedback, a model's signal about the quality of its own reasoning is often unreliable (Kamoi et al., 2024; Tyen et al., 2024), and how that signal works is still being established. These papers improve or test it
##### Overconfidence
> The model is surer of its answers than it should be
###### Learning from Own Attempts
> Showing a model its earlier failures and testing whether its view of itself improves
####### Evaluation
> Papers that measure or explain it
### Training
> What the model learns is built into its weights
#### Limited Self-Improvement
> The model cannot easily improve itself: the way it learns is slow, costly or fixed by people
##### Untrained Reflection Skill
> Standard training does not teach the model to reflect on and revise its own work
###### Reflection Trained as a Skill
> Training the model so that reflecting and revising become part of how it works
####### Method
> Papers that propose a way to do it
