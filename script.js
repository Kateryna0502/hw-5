// Функція, яка перевіряє, чи є число досконалим
function isPerfectNumber(num) {
    // Число не може бути досконалим, якщо воно менше 2
    if (num < 2) return false;

    let sum = 0;

    // Знаходимо всі дільники числа (окрім самого числа)
    for (let i = 1; i <= num / 2; i++) {
        if (num % i === 0) {
            sum += i; // додаємо дільник до суми
        }
    }

    // Порівнюємо суму дільників із самим числом
    return sum === num;
}

// Функція, яка виводить усі досконалі числа у заданому діапазоні
function showPerfectNumbersInRange(min, max) {
    let result = [];

    for (let i = min; i <= max; i++) {
        if (isPerfectNumber(i)) {
            result.push(i);
        }
    }

    if (result.length > 0) {
        alert("Досконалі числа у цьому діапазоні: " + result.join(", "));
    } else {
        alert("У цьому діапазоні немає досконалих чисел.");
    }
}

// 🔹 Запитуємо у користувача межі діапазону
let min = +prompt("Введіть мінімальне число діапазону:");
let max = +prompt("Введіть максимальне число діапазону:");

// Перевірка введення
if (isNaN(min) || isNaN(max) || min < 1 || max <= min) {
    alert("Некоректні межі діапазону!");
} else {
    showPerfectNumbersInRange(min, max);
}