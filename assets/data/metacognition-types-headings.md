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
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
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
#### Unproven Self-Awareness
> It is doubtful whether a model really knows its own mind, or only appears to
##### Unclear Source of the Signal
> It is unclear what a model's confidence or correctness signal is based on, or where inside the model it sits
###### Internal Uncertainty Directions
> Directions inside the model's activations that track how uncertain an answer is
####### Evaluation
> Papers that measure or explain it
### During Reasoning
> Judging its steps while the reasoning is being written
#### Feedback Quality
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
##### Missing Step-Level Signal
> Most self-evaluation scores the whole answer, so it cannot show which step is wrong
###### Step-Level Analysis
> Judging each step as the reasoning unfolds, from stated confidence or signals such as perplexity
####### Evaluation
> Papers that measure or explain it
### Post-Reasoning
> Judging the reasoning once it is complete
#### Reasoning Error
> The steps themselves are wrong or unsupported, or an early mistake carries through to the answer
##### Sycophantic Hallucination
> The model reasons its way to a wrong answer because it agrees with the user's mistaken view
###### Sycophantic Hallucination Detection
> Spotting wrong maths reasoning caused by agreeing with the user
####### Method
> Papers that propose a way to do it
#### Feedback Quality
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
##### Overconfidence
> The model is surer of its answers than it should be
###### Reliability of Assessment Capability
> Testing whether looking back over its own reasoning makes a model less overconfident
####### Evaluation
> Papers that measure or explain it
##### Unclear Answer Reliability
> Answer quality varies, so it is hard to tell which answers to trust, especially in multi-step reasoning
###### Correctness Signals from Internal States
> Reading how the model's hidden states change as it reasons to tell whether the result is right
####### Method
> Papers that propose a way to do it
####### Evaluation
> Papers that measure or explain it
##### Unreliable Confidence
> How well confidence matches real ability changes with the language, the topic or when it is asked
###### Reliability of Assessment Capability
> Testing when the confidence a model gives its own reasoning can be trusted
####### Evaluation
> Papers that measure or explain it
##### Weak Self-Verification
> The model solves problems better than it checks its own work
###### Confidence–Accuracy Tracking vs Humans
> Whether stated confidence rises and falls with accuracy, compared with people
####### Evaluation
> Papers that measure or explain it
#### Undetected Reasoning Errors
> Mistakes inside the reasoning go unnoticed, because only the final answer is scored
##### Outcome-Only Benchmarks
> Tests that score only the final answer miss the mistakes inside the reasoning, so models are asked to find them
###### First-Error Localization & Analysis
> Finding the first wrong step in a worked solution and explaining the mistake
####### Evaluation
> Papers that measure or explain it
### Knowledge
> Judging how far the model's own abilities can be trusted
#### Reasoning Error
> The steps themselves are wrong or unsupported, or an early mistake carries through to the answer
##### Errors Inherited from the Teacher
> A small model trained on a large one can pick up its flawed reasoning
###### Self-Evaluation Distillation
> Teaching a small model to evaluate itself by learning from a large one
####### Method
> Papers that propose a way to do it
#### Unproven Self-Awareness
> It is doubtful whether a model really knows its own mind, or only appears to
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
###### Task Triage under Token Budget
> Choosing which problems to attempt, in what order and with how many tokens, before starting
####### Evaluation
> Papers that measure or explain it
#### Feedback Quality
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
##### Unclear Knowledge Boundary
> The model needs to know which questions it can answer before it starts
###### Confidence-Based Answering & Routing
> Estimating whether it can answer before writing anything, then answering, looking things up or thinking longer
####### Method
> Papers that propose a way to do it
#### Unproven Self-Awareness
> It is doubtful whether a model really knows its own mind, or only appears to
##### Reliability of Self-Report
> What a model says about itself may not match what happens inside it, so it is weak evidence of self-knowledge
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
### Inference-Time
> Changing course while the task is being solved
#### Reasoning Error
> The steps themselves are wrong or unsupported, or an early mistake carries through to the answer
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
###### Step-by-Step Critique & Repair
> Checking each step while solving, and fixing mistakes before they spread
####### Method
> Papers that propose a way to do it
##### Mistakes on Non-Linear Problems
> Even strong models slip on problems that cannot be solved in a straight line of steps
###### Answer Selection by Self-Checking
> Checking each step of several answers, then giving the sounder ones more weight in a vote
####### Method
> Papers that propose a way to do it
#### Poor Exploration
> The model commits to one path and does not look ahead, go back or try another
##### Stuck on Unproductive Paths
> The model keeps following a path that is not working, without going back or changing strategy
###### Bandit-Guided Strategy Switching
> Choosing at each stage whether to continue, backtrack, switch approach or restart
####### Method
> Papers that propose a way to do it
##### No Lookahead
> Writing one word after another leaves no room to plan ahead or undo a bad first decision
###### Self-Evaluation-Guided Search
> Exploring a tree of ideas, judging each one, and going back when a branch fails
####### Method
> Papers that propose a way to do it
#### Unsafe Reasoning
> The model can reason its way to harmful behaviour
##### Fixed Safety Controls
> Safety trained into the weights is hidden, fixed and hard to change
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
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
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
#### Missing Self-Monitoring
> The model does not watch its own reasoning as it works, so the ability has to be added
##### Untrained Meta-Thinking
> Training a single agent has no dedicated way to teach it to monitor and control its reasoning, so this works poorly
###### Hierarchical Meta-Thinking with Multi-Agent RL
> One agent plans and oversees while another carries out the reasoning, both trained together
####### Method
> Papers that propose a way to do it
##### Lack of Reasoning Awareness
> The model is not clearly aware of its own reasoning, so it misses mistakes and falls short on creative, lateral thinking
###### Metacognitive Prompting for Lateral Thinking
> Prompting the model to plan, monitor and reflect so it solves creative puzzles
####### Method
> Papers that propose a way to do it
###### Metacognitive Activation Steering
> Adding "planning", "monitoring" and "reflection" directions to the model's activations while it solves
####### Method
> Papers that propose a way to do it
#### Unproven Self-Awareness
> It is doubtful whether a model really knows its own mind, or only appears to
##### Reliability of Self-Report
> What a model says about itself may not match what happens inside it, so it is weak evidence of self-knowledge
###### Reporting & Controlling Own Activations
> Testing whether a model can describe and change its own activation patterns
####### Evaluation
> Papers that measure or explain it
### Post-Answer Revision
> Judging a finished answer and revising it, without keeping a lesson for later tasks
#### Reasoning Error
> The steps themselves are wrong or unsupported, or an early mistake carries through to the answer
##### Hallucination & Inconsistent Logic
> The model makes things up or its reasoning does not hold together, above all when a problem takes many steps
###### Uncertainty-Scheduled Reflection
> Letting the model's uncertainty decide how many times it looks back and revises
####### Method
> Papers that propose a way to do it
###### Self-Assessed Short Drafts
> Writing a short draft of the reasoning, then reviewing and tightening it in a second round
####### Method
> Papers that propose a way to do it
#### Reasoning Cost
> Trying again and again uses more computation and soon stops helping, so the model checks and corrects to make the effort count
##### Diminishing Returns from Extra Attempts
> Sampling more answers or revising for more rounds helps at first, then stops paying off
###### Verify-Then-Correct Loop
> Sampling several answers, then checking and correcting each one
####### Method
> Papers that propose a way to do it
#### Harmful Self-Revision
> Looking back and revising makes the answer worse or more biased
##### Self-Bias & Overconfidence
> Each round of self-revision can make the model favour its own earlier answer and grow more confident
###### Overconfidence & Calibration
> Measuring and reducing the overconfidence that builds up as a model revises its own answers
####### Evaluation
> Papers that measure or explain it
##### Right Answers Turned Wrong
> Without outside feedback, revising can turn right answers into wrong ones about as often as it fixes wrong ones
###### Uncertainty-Scheduled Reflection
> Reflecting only when the model's answers disagree or its belief shifts between rounds
####### Method
> Papers that propose a way to do it
#### Feedback Quality
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
##### Weak Self-Verification
> The model solves problems better than it checks its own work
###### Verify-Then-Correct Loop
> Hiding a key fact in the question and using the answer to guess it, then correcting the answer if the guess is wrong
####### Method
> Papers that propose a way to do it
#### Unproven Self-Awareness
> It is doubtful whether a model really knows its own mind, or only appears to
##### Doubtful Self-Correction
> It is doubtful that a model can notice and fix its own mistakes without outside help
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
#### Reasoning Error
> The steps themselves are wrong or unsupported, or an early mistake carries through to the answer
##### Error Accumulation
> One early mistake spreads through the steps that follow
###### Verify-and-Correct Training
> Training step by step, first to reason well and then to check and fix its own steps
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
### Training
> What the model learns is built into its weights, so it judges itself better later
#### Feedback Quality
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
##### Overconfidence
> The model is surer of its answers than it should be
###### Calibrated Reasoning Training
> Training a model to reason well and to know when its reasoning can be trusted
####### Method
> Papers that propose a way to do it
##### Weak Self-Verification
> The model solves problems better than it checks its own work
###### Self-Verification Training with RL
> Training one model to solve problems and check its own work, using reinforcement learning
####### Method
> Papers that propose a way to do it
##### Mismatched External Verifier
> An outside reward model does not match the model it scores, so it helps little
###### Self-Verification Training with RL
> Training one model to both answer and check, so no outside reward model is needed
####### Method
> Papers that propose a way to do it
##### No Verification Signal at Test Time
> Once training ends, nothing tells the model whether its answer is right, and adding a separate check is slow
###### Self-Verification Training with RL
> Training the model so that a score read from its last token shows how good its reasoning is
####### Method
> Papers that propose a way to do it
#### Reasoning Error
> The steps themselves are wrong or unsupported, or an early mistake carries through to the answer
##### Unjustified Steps
> Long reasoning contains logical gaps and leaps that nothing in it supports
###### Progressive Confidence Training
> Training a model to build up its confidence as it reasons instead of settling on an answer early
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
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
##### Overconfidence
> The model is surer of its answers than it should be
###### Learning from Own Attempts
> Showing a model its earlier failures and testing whether its view of itself improves
####### Evaluation
> Papers that measure or explain it
### Training
> What the model learns is built into its weights
#### Reasoning Cost
> The model reasons or reflects longer than it needs to, so it judges when to stop or cut back
##### Overlong, Redundant Reasoning
> The reasoning runs on after it has done its job, which wastes time and can lower accuracy
###### Learned Early Exit
> Training a model so it stops reasoning sooner without being told to at answer time
####### Method
> Papers that propose a way to do it
##### Effort Not Matched to Difficulty
> The model spends as much reasoning on easy problems as on hard ones
###### Difficulty-Based Effort Allocation
> Setting how long to reason from how hard the model judges the problem to be
####### Method
> Papers that propose a way to do it
#### Feedback Quality
> The model's judgement of its own steps or answers is weak, whether they are correct or incorrect (Kamoi et al., 2024; Tyen et al., 2024)
##### Weak Self-Verification
> The model solves problems better than it checks its own work
###### Verify-and-Correct Training
> Training one model to switch between solving and checking, and to revise only when the check finds an error
####### Method
> Papers that propose a way to do it
###### Critique-and-Refine Training
> Training the model to critique its reasoning step by step instead of giving a quick verdict
####### Method
> Papers that propose a way to do it
##### Mismatched Critique Data
> The model learns to critique from planted or outdated mistakes, not the ones it makes now
###### Critique-and-Refine Training
> Training reasoning and critique together on the mistakes the model makes now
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
##### Costly Self-Correction Training
> Teaching a model to check and correct itself usually takes a lot of data, heavy training or an outside verifier
###### Verify-and-Correct Training
> Teaching checking and correcting with little data or in simple stages
####### Method
> Papers that propose a way to do it
##### Untrained Reflection Skill
> Standard training does not teach the model to reflect on and revise its own work
###### Verify-and-Correct Training
> Training the model to mix solving and checking in one pass, without being asked to correct
####### Method
> Papers that propose a way to do it
###### Reflection Trained as a Skill
> Training the model so that reflecting and revising become part of how it works
####### Method
> Papers that propose a way to do it
