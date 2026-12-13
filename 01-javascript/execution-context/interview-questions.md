# Interview questions

Answer aloud before opening the hints.

1. What is an execution context?
2. What happens when a function is invoked?
3. Why does accessing a var before its declaration return undefined?
4. Why does accessing let before initialization throw?
5. How does lexical scope differ from the call stack?
6. What causes a stack overflow?
7. How do function declarations differ from function expressions during initialization?
8. Is an execution context the same as a lexical environment?
9. How do ES modules differ from classic scripts in top-level scope?
10. How would you debug a ReferenceError caused by initialization order?

## Hints
1. Specification mechanism tracking evaluation.
2. Context setup, bindings, evaluation, return and stack restoration.
3. Binding initialized to undefined during instantiation.
4. Binding exists but is uninitialized (TDZ).
5. Definition location versus active invocation order.
6. Excessive nested calls, often unbounded recursion.
7. Declarations generally initialized earlier; expressions evaluated at runtime.
8. No; context tracks evaluation and references environments.
9. Modules have module scope and are strict by default.
10. Trace declarations, initialization, module dependencies and call order.
