export const buttonValues = (operation) => [
    // Первый ряд
    { id: 15, value: "AC", type: "special", action: operation.operationLaundry },
    { id: 16, value: "C", type: "special", action: operation.operationClear },
    { id: 17, value: "%", type: "special", action: "" },
    { id: 10, value: "÷", type: "operation", action: "" },
    // Второй ряд
    { id: 7, value: "7", type: "number", action: "" },
    { id: 8, value: "8", type: "number", action: "" },
    { id: 9, value: "9", type: "number", action: "" },
    { id: 11, value: "×", type: "operation", action: "" },
    // Третий ряд
    { id: 4, value: "4", type: "number", action: "" },
    { id: 5, value: "5", type: "number", action: "" },
    { id: 6, value: "6", type: "number", action: "" },
    { id: 12, value: "-", type: "operation", action: "" },
    // Четвертый ряд
    { id: 1, value: "1", type: "number", action: "" },
    { id: 2, value: "2", type: "number", action: "" },
    { id: 3, value: "3", type: "number", action: "" },
    { id: 13, value: "+", type: "operation", action: "" },
    // Пятый ряд
    { id: 18, value: "+/-", type: "number", action: "" },
    { id: 0, value: "0", type: "number", action: "" },
    { id: 19, value: ".", type: "number", action: operation.operationPoint },
    { id: 14, value: "=", type: "operation", action: operation.operationResult },
];