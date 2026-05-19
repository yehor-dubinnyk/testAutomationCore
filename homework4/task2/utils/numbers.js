export function clamp(val, min, max) {
    if (val < min) {
        return min
    }
    else if (val > max) {
        return max
    }
    return val
}

export function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// console.log(clamp(25, 10, 20))
// console.log(randomInt(10, 20))