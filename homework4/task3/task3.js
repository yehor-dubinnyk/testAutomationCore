//import calculator from "./calculator"

async function calculate(a, b) {
    console.log("Завантаження калькулятора...")
    const calc = await import("./calculator.js")
    const calculator = calc.default
    console.log(`Add: ${calculator.add(a, b)}`)
    console.log(`Subtract: ${calculator.subtract(a, b)}`)
    console.log(`Multiply: ${calculator.multiply(a, b)}`)
    try {
    console.log(`Divide: ${calculator.divide(a, b)}`)
    } catch (error) {
        console.log(`Divide: ${error.message}`)
    }
}

calculate(3, 0)