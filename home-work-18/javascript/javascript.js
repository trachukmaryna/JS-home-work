"use strict";
// Задача 1. Розробити калькулятор
window.addEventListener('load', () => {
    class Calculator {
        // Метод додавання
        static addition(num1, num2) {
            return num1 + num2;
        }
        // Метод віднімання
        static subtraction(num1, num2) {
            return num1 - num2;
        }
        // Метод множення
        static multiplication(num1, num2) {
            return num1 * num2;
        }
        // Метод ділення
        static division(num1, num2) {
            if (num2 === 0)
                throw new Error("You cannot divide by zero!");
            return num1 / num2;
        }
    }
    //--------------------------------------------------------------------------------------------------------
    function readNumbersFromFields() {
        const firstInput = document.getElementById('number-first');
        const firstNumber = Number(firstInput.value);
        const secondInput = document.getElementById('number-second');
        const secondNumber = Number(secondInput.value);
        return [firstNumber, secondNumber];
    }
    //--------------------------------------------------------------------------------------------------------
    function showResult(text) {
        const resultInput = document.getElementById('result');
        resultInput.value = text;
    }
    //--------------------------------------------------------------------------------------------------------
    function handleAddition() {
        const [firstNumber, secondNumber] = readNumbersFromFields();
        const addition = Calculator.addition(firstNumber, secondNumber);
        showResult(addition.toString());
    }
    document.getElementById('addition').onclick = handleAddition;
    //--------------------------------------------------------------------------------------------------------
    function handleSubtraction() {
        const [firstNumber, secondNumber] = readNumbersFromFields();
        const subtraction = Calculator.subtraction(firstNumber, secondNumber);
        showResult(subtraction.toString());
    }
    document.getElementById('subtraction').onclick = handleSubtraction;
    //--------------------------------------------------------------------------------------------------------
    function handleMultiplication() {
        const [firstNumber, secondNumber] = readNumbersFromFields();
        const multiplication = Calculator.multiplication(firstNumber, secondNumber);
        showResult(multiplication.toString());
    }
    document.getElementById('multiplication').onclick = handleMultiplication;
    //--------------------------------------------------------------------------------------------------------
    function handleDivision() {
        try {
            const [firstNumber, secondNumber] = readNumbersFromFields();
            const division = Calculator.division(firstNumber, secondNumber);
            showResult(division.toString());
        }
        catch (error) {
            showResult(error instanceof Error ? error.message : 'Error');
        }
    }
    document.getElementById('division').onclick = handleDivision;
});
//==========================================================================================================================================================
//Задача 2. Зробити конвертер валют (курси валют – константи у скрипті)
window.addEventListener('load', () => {
    const usdRate = 45.10;
    const eurRate = 48.42;
    function convert(amountInGrn, rate) {
        if (amountInGrn <= 0)
            throw new Error("Incorrect amount!");
        return amountInGrn / rate;
    }
    function handleConvert() {
        try {
            const grnInput = document.getElementById('sum-in-grn');
            const grnAmount = Number(grnInput.value);
            const usdAmount = convert(grnAmount, usdRate);
            const eurAmount = convert(grnAmount, eurRate);
            const eurInput = document.getElementById('sum-in-eur');
            eurInput.value = eurAmount.toFixed(2);
            const usdInput = document.getElementById('sum-in-usd');
            usdInput.value = usdAmount.toFixed(2);
        }
        catch (error) {
            alert(error instanceof Error ? error.message : 'Error');
        }
    }
    document.getElementById('convert').onclick = handleConvert;
});
//==========================================================================================================================================================
// Задача 3. Користувач задає рік народження.Визначити кількість років користувача.
window.addEventListener('load', () => {
    const maxAge = 150;
    const currentYear = new Date().getFullYear();
    function getAgeDifference(year) {
        if (year > currentYear)
            throw new Error("The year of birth cannot be greater than the current year.");
        if (year < currentYear - maxAge)
            throw new Error("Invalid year.");
        return currentYear - year;
    }
    function handleAgeCalculation() {
        try {
            const yearInput = document.getElementById('year-of-birth');
            const yearValue = Number(yearInput.value);
            const result = document.getElementById('result-text');
            const age = getAgeDifference(yearValue);
            result.innerText = `Your age: ${age} yr.`;
        }
        catch (error) {
            alert(error instanceof Error ? error.message : 'Error');
        }
    }
    document.getElementById('result-button').onclick = handleAgeCalculation;
});
//==========================================================================================================================================================
// Задача № 4. Наперед задано у скрипті масив зі списком бажань.
// Після завантаження сторінки випадковим чином вибираються 3 і відображаються у окремих div (їх треба створити і додати на сторінку)
window.addEventListener('load', () => {
    const wishList = [
        "Noise-canceling headphones",
        "Mechanical keyboard",
        "Kindle e-reader",
        "Espresso machine",
        "Leather backpack",
        "Merino wool sweater",
        "Camera lens",
        "Weekend trip to Kyoto",
        "Standing desk",
        "Smart watch"
    ];
    function getRandomIndex(array) {
        const randomIndex = Math.floor(Math.random() * array.length);
        return randomIndex;
    }
    function choiceOfWishes(array) {
        const newWishlist = [];
        const countWishes = 3;
        while (newWishlist.length < countWishes) {
            const randomIndex = getRandomIndex(array);
            const wish = array[randomIndex];
            if (!newWishlist.includes(wish)) {
                newWishlist.push(wish);
            }
        }
        return newWishlist;
    }
    const container = document.getElementById('wishlist');
    const newWishlist = choiceOfWishes(wishList);
    for (let i = 0; i < newWishlist.length; i++) {
        const wishDiv = document.createElement('div');
        wishDiv.innerText = newWishlist[i];
        container.append(wishDiv);
    }
});
//==========================================================================================================================================================
// Задача 5. Відобразити таблицю з випадковими числами (її треба динамічно створити і вставити на сторінку). Кількість рядків і стовпців задає користувач.
window.addEventListener('load', () => {
    function createTable(rowsNumber, columnsNumber) {
        const table = document.createElement('table');
        const minNum = 1;
        const maxNum = 10;
        for (let row = 0; row < rowsNumber; row++) {
            const tr = document.createElement('tr');
            for (let col = 0; col < columnsNumber; col++) {
                const td = document.createElement('td');
                const randomNum = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
                td.innerText = `${randomNum}`;
                tr.append(td);
            }
            table.append(tr);
        }
        return table;
    }
    function handleCreateTable() {
        const tableContainer = document.getElementById('dynamic-table');
        const rowsInput = document.getElementById("rows");
        const rowsCount = Number(rowsInput.value);
        const columnsInput = document.getElementById("columns");
        const columnsCount = Number(columnsInput.value);
        tableContainer.innerHTML = '';
        const newTable = createTable(rowsCount, columnsCount);
        tableContainer.append(newTable);
    }
    document.getElementById('create-table').onclick = handleCreateTable;
});
//==========================================================================================================================================================
// Задача № 6. Користувач задає кількість оцінок і натискає на кнопку «get table».
// В результаті формується таблиця з input, куди користувач вводить оцінки.
// Після цього натискає на кнопку “get sum” і знаходить середнє значення.
window.addEventListener('load', () => {
    function createScoresTable(scoresNum) {
        const scoresTable = document.createElement('table');
        const tr = document.createElement('tr');
        for (let col = 0; col < scoresNum; col++) {
            const td = document.createElement('td');
            const tdInput = document.createElement('input');
            tdInput.type = 'number';
            tdInput.classList.add('grade');
            td.append(tdInput);
            tr.append(td);
        }
        scoresTable.append(tr);
        return scoresTable;
    }
    function handleGetTable() {
        const scoreNumInput = document.getElementById("scores-number");
        const scoresVal = Number(scoreNumInput.value);
        const scoresCont = document.getElementById("scores-table");
        scoresCont.innerHTML = '';
        const newTable = createScoresTable(scoresVal);
        scoresCont.append(newTable);
    }
    document.getElementById('get-table').onclick = handleGetTable;
    function handleGetAverage() {
        const gradeInputs = Array.from(document.querySelectorAll('.grade'));
        const sum = gradeInputs.reduce((total, input) => total + Number(input.value), 0);
        const average = sum / gradeInputs.length;
        const averageBlock = document.getElementById('average');
        averageBlock.innerText = `Average grade: ${average.toFixed(1)}`;
    }
    document.getElementById('get-average').onclick = handleGetAverage;
});
//==========================================================================================================================================================
// Задача 7. Подорож складається з 3 етапів.
// На кожному етапі користувач може вибрати один з видів транспорту(авто, автобус,літак - випадаючий список),
// харчування(сніданок, обід, вечеря – checkbоx)
// та одного з 3 - х гідів(використати - radio buttons).
// Ціни визначте самі.
// Підрахувати загальну вартість.
window.addEventListener('load', () => {
    function handleCalculateTravel() {
        const transportSelects = Array.from(document.querySelectorAll('.transport__select'));
        const foodsInput = Array.from(document.querySelectorAll('.food__input:checked'));
        const guidesInput = Array.from(document.querySelectorAll('.guides input:checked'));
        const travelsSum = transportSelects.reduce((prevSum, travel) => prevSum + Number(travel.value), 0);
        const foodsSum = foodsInput.reduce((prevSum, food) => prevSum + Number(food.value), 0);
        const guidesSum = guidesInput.reduce((prevSum, guide) => prevSum + Number(guide.value), 0);
        const totalSum = travelsSum + foodsSum + guidesSum;
        const resultBlock = document.getElementById('travel-sum');
        resultBlock.innerText = `Total sum: ${totalSum}`;
    }
    document.getElementById('travel-btn').onclick = handleCalculateTravel;
});
//==========================================================================================================================================================
