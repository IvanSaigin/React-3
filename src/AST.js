class ASTNode {
    constructor(value, left = null, right = null) {
        this.value = value
        this.left = left
        this.right = right
    }
}

export class AST {
    constructor(tokens) {
        this.tokens = tokens
        this.root = this.buildTree(tokens)
    }

    // Проверяем, что вся последовательность в скобках
    isWrapped(tokens) {
        if (tokens[0] !== "(" || tokens.at(-1) !== ")") return false
        let depth = 0
        for (let i = 0; i < tokens.length - 1; i++) {
            if (tokens[i] === "(") depth++
            if (tokens[i] === ")") depth--
            if (depth === 0) return false
        }
        return true
    }

    buildTree(tokens) {
        if (tokens.length === 0) return null
        if (tokens.length === 1) return new ASTNode(tokens[0])

        // Снимаем внешние скобки, только если они охватывают всё выражение
        if (this.isWrapped(tokens)) {
            return this.buildTree(tokens.slice(1, -1))
        }

        const priority = { "+": 1, "-": 1, "×": 2, "÷": 2, "%": 2 }
        let minPriority = Infinity
        let index = -1
        let depth = 0

        for (let i = 0; i < tokens.length; i++) {
            const token = tokens[i]
            if (token === "(") depth++
            else if (token === ")") depth--
            else if (depth === 0 && priority[token] !== undefined) {
                if (priority[token] <= minPriority) {
                    minPriority = priority[token]
                    index = i
                }
            }
        }

        // Если оператор не найден — это число
        if (index === -1) {
            return new ASTNode(tokens[0])
        }

        // Разбиваем на левое и правое поддерево
        const leftTokens = tokens.slice(0, index)
        const rightTokens = tokens.slice(index + 1)
        return new ASTNode(
            tokens[index],
            this.buildTree(leftTokens),
            this.buildTree(rightTokens)
        )
    }

    calculate(node = this.root) {
        if (!node.left && !node.right) return Number(node.value)

        const left = this.calculate(node.left)
        const right = this.calculate(node.right)

        switch (node.value) {
            case "+": return Number(left + right)
            case "-": return Number(left - right)
            case "×": return Number(left * right)
            case "÷": return Number(left / right)
            case "%": return Number(left % right)

        }
    }

    // Для визуализации дерева с палочками
    printTree(node = this.root, prefix = "", isLeft = true) {
        if (!node) return
        if (node.right) this.printTree(node.right, prefix + (isLeft ? "│   " : "    "), false)
        console.log(prefix + (isLeft ? "└── " : "┌── ") + node.value)
        if (node.left) this.printTree(node.left, prefix + (isLeft ? "    " : "│   "), true)
    }
}