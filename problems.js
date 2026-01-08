// Problem 1

function reverse(str) {
    return str.split('').reverse().join('');
}

console.log(reverse("hello"));

// Problem 2

function count(str) {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    let count = 0;

    for (const char of str.toLowerCase()) {
        if (vowels.has(char)) {
            count++;
        }
    }

    return count;
}
console.log(count("nahid"));

// problem 3

function palindrome(word) {
    const normalWord = word
    const reverse = word.split('').reverse().join('')
    if (normalWord == reverse) {
        return console.log("The word is palindrome..")
    }
    else return console.log("The word is not palindrome")
}

console.log(palindrome("apa"))

// problem 4

function maximum(arr) {

    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

console.log(maximum([3, 7, 2, 9, 5]));

// problem 5

function removingDuplicate(arr) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (!result.includes(arr[i])) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(removingDuplicate([1, 4, 4, 5, 6, 7]))

// problem 6

function sum(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i]
    }

    return sum;
}


console.log(sum([1, 2, 3, 4, 5]));

// problem 7

function evenNumbers(arr) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            result.push(arr[i]);
        }
    }

    return result;
}
console.log(evenNumbers([1, 6, 7, 8, 9, 5, 6]))

// Problem 8

// could not solve it with proper method

// problem 9

function factorial(number) {
    if (number < 0) return undefined;
    let result = 1;

    for (let i = 2; i <= number; i++) {
        result = result * i;
    }

    return result;
}

console.log(factorial(5));

// problem 10

function pingPong(number) {
    if (number % 3 == 0 && number % 5 == 0) return console.log("PingPong")
    else if (number % 5 == 0) return console.log("Pong")
    else if (number % 3 == 0) return console.log("Ping")
    else return console.log(number)
}

console.log(pingPong(1))