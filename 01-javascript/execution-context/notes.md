# JavaScript Execution Context

Everything in JavaScript executes within an **Execution Context (EC)**.

An Execution Context can be visualized as a box containing two separate blocks:

```text
+---------------------------------------------+
|              Execution Context              |
+----------------------+----------------------+
| Memory Block         | Code Block           |
| Variable Environment | Thread of Execution  |
+----------------------+----------------------+
```

## 1. Memory Block (Variable Environment)

The memory block stores variables and function bindings. Conceptually, these can be represented as key-value pairs.

```text
a: 10
sum: function(a, b) { return a + b; }
```

## 2. Code Block (Thread of Execution)

This is the block where code execution takes place.

JavaScript executes synchronous code on a single thread, one operation at a time, in sequence. Asynchronous operations are coordinated through mechanisms such as the event loop and task queues.

## Global Execution Context (GEC)

When JavaScript begins evaluating a classic script, a Global Execution Context is established. ES modules instead use a module execution context.

Execution can be understood in two phases:

### Phase 1: Memory Creation

During this phase, bindings for variables and functions are established before statements execute.

- Variables declared using `var` are initialized with `undefined`.
- Variables declared using `let` and `const` remain uninitialized until their declarations execute. This period is called the Temporal Dead Zone (TDZ).
- Function declarations are initialized with their function objects, making them callable before their declaration appears in the code.

### Phase 2: Code Execution

During this phase, the code starts executing in sequence.

- When a variable assignment executes, its binding receives the assigned value.
- When a function is invoked, a new Function Execution Context (local EC) is created for that invocation.
- The local EC follows a similar process of binding initialization and code execution.
- Once the function finishes, either through a return statement or by reaching the end of its body, its execution context is removed from the call stack. Exceptions can also cause the stack to unwind.

## Call Stack

The creation, execution and removal of execution contexts are managed by the **Call Stack**, which follows the **Last In, First Out (LIFO)** principle.

1. The Global Execution Context is pushed onto the call stack when script evaluation begins.
2. Whenever a function is invoked, its local EC is pushed onto the call stack.
3. If that function invokes another function, another local EC is pushed on top of the stack.
4. When a function finishes executing, its EC is popped off the stack and execution resumes in the calling context.
5. Once global script evaluation finishes, its execution context is also removed from the stack.

```text
During nested function execution:

+-----------------------+
| Function B EC         | <- Top of stack
+-----------------------+
| Function A EC         |
+-----------------------+
| Global EC             |
+-----------------------+
```

> The two-block model and two-phase process are conceptual simplifications used to understand JavaScript execution. They are not literal descriptions of every JavaScript engine's internal implementation. Popping an execution context does not necessarily delete all its bindings from memory; closures can retain access to them.
