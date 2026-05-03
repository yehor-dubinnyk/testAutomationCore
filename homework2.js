function showAge(age) {
    if(age < 12) {
        return "Дитина"
    }
    else if(12 <= age && age <= 17) {
        return "Підліток"
    }
    else if(18 <= age && age <= 64) {
        return "Дорослий"
    }
    else return "Пенсіонер"
}

console.log(showAge(100))


function showMarkLitteral(score) {
switch (true) {
    case (score >= 90):
        return "A"
    case (score >= 70):
        return "B"
    case (score >= 50):
        return "C"
    default:
        return "F"
    }
}

console.log(showMarkLitteral(49))

function showSeason(month) {
    switch (true) {
    case (month == 12 || month == 1 || month == 2):
        return "Зима"
    case (month == 3 || month == 4 || month == 5):
        return "Весна"
    case (month == 6 || month == 7 || month == 8):
        return "Літо"
        case (month == 9 || month == 10 || month == 11):
        return "Осінь" 
    default:
        return "Невірний місяць"
    }
}

console.log(showSeason(80))

function returnNumbers(n = 30) {
    let result = []
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0) {
            result.push("Fizz")
        }
        else if (i % 5 === 0) {
            result.push("Buzz")
        }
        else result.push(i)
    }
    return result
}

console.log(returnNumbers())

function showMinDivider(number) {
    let i = 2
    while (number) {
        if (number % i === 0) {
            return i
        }
        i++
    }

}
console.log(showMinDivider(91))

function returnNumsWithout3And7() {
    let result = [];
    for (let i = 1; i <= 100; i++) {
        let s = i.toString();
        if (s.includes('3') || s.includes('7')) {
            continue;
        }
        result.push(i);
    }
    return result
}

console.log(returnNumsWithout3And7())

function greeting(name = "Гість", greeting = "Привіт") {
    return `${greeting}, ${name}!`
}
console.log(greeting('Коля'))

function calculator(a, b, operation = 'add') {

switch (operation) {
    case "add":
        return a + b;
    case "subtract":
        return a - b;
    case "multiply":
        return a * b;
    case "divide":
        if (b === 0) {
            return "Неможливо поділити на нуль!";
        }
            return a / b;
    default:
            return "Невідома операція";
    }
}

console.log(calculator(6, 0, 'divide')); // use add, multiply, subtract or divide as a third parameter

// function generatePassword(length = 8) {
//     let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
//     Math.random() + Math.floor()
// }