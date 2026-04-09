console.log('number' + 3 + 3) // number33, concatenation
console.log(null + 3) // 3, addition
console.log(5 && "qwerty") // qwerty, return last true
console.log(+'40' + +'2' + "hillel") // 42hillel, unary plus converts to number 40+2=42, and concatenation
console.log('10' - 5 === 6) // false, '10' converts tu number 10-5=5, 5 === 6 is false
console.log(true + false) // 1, true 1, false 0, 1+0=1 (addition)
console.log('4px' - 3) // NaN, '4px' cannot be converted to a number
console.log('4' - 3) // 1, 4 is converted to number, 4-3=1
console.log('6' + 3 ** 0) // 61, 3**0 = 1, conctenation
console.log(12 / '6') // 2, '6' converted to number, 12 /6 = 2
console.log('10' + (5 === 6)) // 10false, 5===6 is false, concatention
console.log(null == '') // false, null does not equal to empty string
console.log(3 ** (9 / 3)) // 27, 9/3 = 3, 3*3*3 = 27
console.log(!!'false' == !!'true') // true, 'false' and 'true' are string, true == true 
console.log(0 || '0' && 1) // 1, && goes first, '0' = true, 1 = true -> 0 || 1 = 1, last true
console.log((+null == false) < 1) // false, unary plus converts null to 0, 0 == false is true, true < 1 is false (true == 1)
console.log(false && true || true) // true,  false && true is true, true && true is true
console.log(false && (false || true)) // false, false || true is true, false && true is false
console.log((+null == false) < 1 ** 5) // false, +null convers to 0, 0 == false is true, 1**5=1, true < 1 is false (true == 1)


