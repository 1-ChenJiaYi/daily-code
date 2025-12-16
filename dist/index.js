"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/index.ts
function fibonacci(n) {
    if (n <= 1)
        return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}
console.log(fibonacci(10)); // 输出 55
//# sourceMappingURL=index.js.map