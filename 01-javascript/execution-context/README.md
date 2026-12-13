# Execution Context

## Learning objectives
- Explain global, function and eval execution contexts.
- Understand lexical environments, environment records and outer references.
- Trace the call stack, hoisting, TDZ and function invocation.
- Distinguish lexical scope from dynamic call order.

## Mental model
An execution context is a specification mechanism for tracking evaluation. Global script evaluation and function calls establish contexts. The engine maintains an execution context stack. Bindings are established during declaration instantiation; statements then execute. var bindings are initialized to undefined, while let and const bindings remain uninitialized until their declarations execute. Function declarations are generally initialized before statements execute.

The common creation/execution phase diagram is a teaching simplification, not a literal description of every engine implementation.

## Study plan (60 minutes)
- 20 min: Watch a lesson.
- 15 min: Trace examples on paper.
- 20 min: Solve exercises before running them.
- 5 min: Explain the concept aloud and update progress.md.

## Resources
- [Namaste JavaScript — Akshay Saini: How JavaScript works and execution context](https://www.youtube.com/watch?v=ZvbzSrg0afE) (English/Indian teaching style)
- [Hindi execution context lessons — YouTube search](https://www.youtube.com/results?search_query=Chai+aur+Code+javascript+execution+context+call+stack)
- [MDN JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

Video availability has not been independently checked.

## Completion
- [ ] Explain execution context and call stack without notes.
- [ ] Predict all exercise outputs.
- [ ] Answer interview questions aloud.
- [ ] Log progress and schedule revision.
