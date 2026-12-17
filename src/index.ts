import {
    createBook,
    markAsRead,
    getBookInfo,
    countReadBooks
} from "./library";

// Задание 2.1. Базовые типы с явной аннотацией.
let studentName: string = "Иван";
let studentAge: number = 20;
let isEnrolled: boolean = true;
let middleName: null = null;
let hobby: undefined = undefined;

console.log("Студент:", studentName);
console.log("Возраст:", studentAge);
console.log("Обучается:", isEnrolled);
console.log("Отчество:", middleName);
console.log("Хобби:", hobby);

// Задание 2.2. Типы выводятся компилятором автоматически.
let city = "Москва";             // string
let population = 12_000_000;      // number
let isCapital = true;             // boolean

console.log("Город:", city);
console.log("Население:", population);
console.log("Столица:", isCapital);

// Задание 2.3. Примеры ошибок типизации оставлены в комментариях,
// чтобы итоговый проект успешно проходил компиляцию.
//
// let title: string = "Книга";
// title = 123;
// Ошибка: Type 'number' is not assignable to type 'string'.
//
// let pages: number = 300;
// pages = "много";
// Ошибка: Type 'string' is not assignable to type 'number'.
//
// let isRead: boolean = false;
// isRead = 1;
// Ошибка: Type 'number' is not assignable to type 'boolean'.

// Задание 2.4. При strict: true null нельзя присвоить string.
let userName: string | null = null;
userName = "Иван";
console.log("Имя пользователя:", userName);

// Часть 3. Типизированные функции.
function formatPrice(value: number): string {
    return value.toLocaleString("ru-RU", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " ₽";
}

function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}

function logMessage(message: string): void {
    console.log(message);
}

function repeat(text: string, times: number = 2): string {
    return text.repeat(times);
}

function describeUser(name: string, age?: number): string {
    if (age !== undefined) {
        return `${name}, возраст: ${age}`;
    }
    return name;
}

// Корректные вызовы.
console.log(formatPrice(1234.5));
console.log(clamp(15, 0, 10));
logMessage("Привет");
console.log(repeat("abc"));
console.log(describeUser("Иван"));
console.log(describeUser("Иван", 25));

// Некорректные вызовы для демонстрации ошибок оставлены в комментариях:
// formatPrice("100"); // string нельзя передать вместо number.
// clamp(5, 0);         // Ожидается 3 аргумента, передано 2.
// logMessage(123);     // number нельзя передать вместо string.

// Задание 3.3. void и undefined.
function returnUndefined(): undefined {
    return undefined;
}

logMessage("Функция с типом void ничего явно не возвращает.");
console.log("Функция с типом undefined вернула:", returnUndefined());

// Часть 4. Мини-проект «Библиотека».
const books = [
    createBook("1984", "Джордж Оруэлл", 1949),
    createBook("Мастер и Маргарита", "Михаил Булгаков", 1967),
    createBook("Преступление и наказание", "Фёдор Достоевский", 1866)
];

if (books[0] && books[2]) {
    books[0] = markAsRead(books[0]);
    books[2] = markAsRead(books[2]);
}

books.forEach((book) => console.log(getBookInfo(book)));
console.log(`Прочитано книг: ${countReadBooks(books)}`);
