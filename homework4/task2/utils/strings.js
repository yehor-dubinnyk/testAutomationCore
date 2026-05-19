export function capitalize(str) {
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

export function truncate(str, n) {
    if (str.length > n) {
        return str.slice(0, n) + '...'
    }
    return str
}

// console.log(capitalize('сЛоВо'))
// console.log(truncate('Дуже ДОВГЕ речеННя', 5))