# Experiment-01-Event-Loop

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
Custom EventEmitter events, DOM-like events and event loop order.

## Steps to run
```bash
node event-demo.js
```

The order of setTimeout(0) and setImmediate() is not guaranteed here.

## Result
The program demonstrated custom events, multiple click listeners, synchronous execution,
`process.nextTick()`, `setTimeout()`, and `setImmediate()`.

```text
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
3. setTimeout callback
4. setImmediate callback
```

The `setTimeout()` and `setImmediate()` callbacks may appear in either order.
