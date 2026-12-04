"use strict";
//Задача 0, Дано два об’єкта. Обидва містять масив цілих чисел.
//При цьому у одному з них є функція знаходження суми,
//а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням.
//Використати обидва методи стосовно обидвох об’єктів(використати call, apply)
if (confirm('Почнемо? Задача № 0')) {
    // 1. Функція знаходження суми
    const firstObject = {
        numbers: [2, 5, 6, 8, 9],
        getSum: function () {
            return this.numbers.reduce((prevSum, number) => prevSum + number, 0);
        }
    };
    // 2. Функція перевірки та меж
    function getBounds() {
        const minNumber = parseInt(prompt('Введіть мінімальне значення') ?? '');
        const maxNumber = parseInt(prompt('Введіть максимальне значення') ?? '');
        if (!isFinite(minNumber) || !isFinite(maxNumber) || minNumber >= maxNumber)
            throw new Error("Некоректні дані");
        return [minNumber, maxNumber];
    }
    const bounds = getBounds();
    // 3. Функція добутку тих, які знаходяться між заданими мінімальним і максимальних значенням
    const secondObject = {
        numbers: [6, 4, 3, 1, 10],
        getProduct: function (minNumber, maxNumber) {
            return this.numbers.reduce((prevProd, number) => {
                if (number > minNumber && number < maxNumber) {
                    if (prevProd === null)
                        return number;
                    return prevProd * number;
                }
                return prevProd;
            }, null);
        }
    };
    const productForFirstObject = secondObject.getProduct.apply(firstObject, bounds);
    const productForSecondObject = secondObject.getProduct.call(secondObject, bounds[0], bounds[1]);
    const sumForSecondObject = firstObject.getSum.apply(secondObject);
    const sumForFirstObject = firstObject.getSum.call(firstObject);
    if (productForSecondObject === null)
        console.log(`У діапазоні чисел немає для другого об'єкта`);
    else
        console.log(`Добуток з call для другого об'єкту: ${productForSecondObject}`);
    console.log(`Сума з apply для другого об'єкту: ${sumForSecondObject}`);
    if (productForFirstObject === null)
        console.log(`У діапазоні чисел немає для першого об'єкта`);
    else
        console.log(`Добуток з apply для першого об'єкту: ${productForFirstObject}`);
    console.log(`Сума з call для першого об'єкту: ${sumForFirstObject}`);
}
//==========================================================================================================================
// Задача 1. Створити об’єкт «Тир». У масиві зберігаються 1, якщо у цьому квадраті є заєць і 0 в іншому випадку.
// Тир
// Поля(властивості)
// Масив, у якому зберігається поле з зайцями
// Методи(дії)
// Метод пострілу(задається позиція пострілу)
// Виведення ігрового поля
if (confirm('Почнемо? Задача № 1')) {
    const shootingGallery = {
        // Масив, у якому зберігається поле з зайцями
        field: [],
        fillTheFieldWithZeros: function () {
            this.field = new Array(10).fill(0);
        },
        // Методи(дії)
        placeRabbits: function (countOfRabbits) {
            const randomMinIndex = 0;
            const randomMaxIndex = this.field.length - 1;
            let placedRabbits = 0;
            if (countOfRabbits > this.field.length || countOfRabbits <= 0 || this.field.length === 0)
                throw new Error("Некоректні дані");
            while (countOfRabbits > placedRabbits) {
                const randomPlace = Math.floor(Math.random() * (randomMaxIndex - randomMinIndex + 1) + randomMinIndex);
                if (this.field[randomPlace] === 0) {
                    this.field[randomPlace] = 1;
                    placedRabbits++;
                }
            }
        },
        // Метод пострілу(задається позиція пострілу)
        shoot: function (cellNumber) {
            if (cellNumber < 0 || cellNumber >= this.field.length || !Number.isInteger(cellNumber))
                throw new Error("Такої клітинки не існує");
            if (this.field[cellNumber] === 1) {
                this.field[cellNumber] = 0;
                return true;
            }
            return false;
        },
        // Виведення ігрового поля
        displayGameBoard: function () {
            return this.field.map(() => "*").toString();
        }
    };
    const countOfRabbits = 3;
    shootingGallery.fillTheFieldWithZeros();
    shootingGallery.placeRabbits(countOfRabbits);
    console.log(shootingGallery.displayGameBoard());
    const numberOfShots = 5;
    for (let i = 0; i < numberOfShots; i++) {
        const cellNumber = parseInt(prompt('Введіть номер клітинки') ?? '');
        if (shootingGallery.shoot(cellNumber)) {
            console.log('Влучив');
            if (!shootingGallery.field.includes(1)) {
                console.log(`Усі зайці спіймані!`);
                break;
            }
        }
        else
            console.log('Промахнувся');
    }
    if (shootingGallery.field.includes(1))
        console.log(`Закінчились постріли`);
}
//==========================================================================================================================
// Задача 2. Створити об’єкт «Авто».
// Авто
// Поля(властивості)
// Марка
// Розмір бака
// Кількість наявних літрів
// Кількість місць
// Кількість пасажирів
// Методи(дії)
// Заправка на вказану кількість літрів
// Виведення кількості пасажирів
// Додавання пасажирів
// Висадка пасажирів
if (confirm('Почнемо? Задача № 2')) {
    const car = {
        // Марка
        brand: 'Toyota',
        // Розмір бака
        fuelTankCapacity: 55,
        // Кількість наявних літрів
        currentFuelLiters: 20,
        // Кількість місць
        seatsCount: 5,
        // Кількість пасажирів
        passengersCount: 2,
        // Заправка на вказану кількість літрів
        refuelByLiters: function (litersToAdd) {
            if (!isFinite(litersToAdd) || litersToAdd <= 0)
                throw new Error("Некоректна кількість літрів");
            if (this.currentFuelLiters + litersToAdd > this.fuelTankCapacity)
                throw new Error("Перевищення ємності баку");
            this.currentFuelLiters += litersToAdd;
        },
        // Виведення кількості пасажирів
        displayPassengersCount: function () {
            return `кількість пасажирів: ${this.passengersCount}`;
        },
        // Додавання пасажирів
        addPassengers: function (passengersToAdd) {
            if (passengersToAdd <= 0 || !Number.isInteger(passengersToAdd))
                throw new Error("Некоректна кількість пасажирів");
            if (this.passengersCount + passengersToAdd > this.seatsCount - 1)
                throw new Error("Перевищення кількості місць");
            this.passengersCount += passengersToAdd;
        },
        // Висадка пасажирів
        removePassengers: function (passengersToRemove) {
            if (passengersToRemove <= 0 || !Number.isInteger(passengersToRemove))
                throw new Error("Некоректна кількість пасажирів");
            if (this.passengersCount < passengersToRemove)
                throw new Error("Недостатня кількість пасажирів для висадки");
            this.passengersCount -= passengersToRemove;
        }
    };
    const litersToAdd = 15;
    car.refuelByLiters(litersToAdd);
    console.log(`В баці після заправки ${car.currentFuelLiters} літрів`);
    const passengersToAdd = 2;
    car.addPassengers(passengersToAdd);
    console.log(`Після посадки ${car.displayPassengersCount()}`);
    const passengersToRemove = 1;
    car.removePassengers(passengersToRemove);
    console.log(`Після висадки ${car.displayPassengersCount()}`);
}
//==========================================================================================================================
// Задача 3. Розробити клас MultChecker для перевірки таблиці множення
// Поля
// Число, яке перевіряємо(наприклад, перевірка частини таблиці множення на 7)
// Кількість правильних відповідей
// Кількість неправильних відповідей
// Методи
// Генерування прикладу(метод випадковим чином визначає друге число, перше число фіксоване)
// Перевірка правильності вказаної відповіді
// render - виведення інформації про тестування на екран
if (confirm('Почнемо? Задача № 3')) {
    class MultChecker {
        // Число, яке перевіряємо(наприклад, перевірка частини таблиці множення на 7)
        numberToCheck;
        // Кількість правильних відповідей
        correctAnswersCount;
        // Кількість неправильних відповідей
        incorrectAnswersCount;
        currentMultiplier;
        constructor(numberToCheck) {
            this.numberToCheck = numberToCheck;
            this.correctAnswersCount = 0;
            this.incorrectAnswersCount = 0;
            this.currentMultiplier = 1;
        }
        // Генерування прикладу(метод випадковим чином визначає друге число, перше число фіксоване)
        generateExample() {
            const minNumber = 1;
            const maxNumber = 10;
            this.currentMultiplier = Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber);
            return `${this.numberToCheck} * ${this.currentMultiplier} = ?`;
        }
        // Перевірка правильності вказаної відповіді
        checkExampleResult(userAnswer) {
            let isCorrect = false;
            if (userAnswer === this.numberToCheck * this.currentMultiplier) {
                this.correctAnswersCount++;
                isCorrect = true;
            }
            else {
                this.incorrectAnswersCount++;
            }
            return isCorrect;
        }
        // render - виведення інформації про тестування на екран
        render() {
            return `Кількість правильних відповідей ${this.correctAnswersCount}; Кількість неправильних відповідей ${this.incorrectAnswersCount}`;
        }
    }
    const numberToCheck = 7;
    const multChecker = new MultChecker(numberToCheck);
    const examplesCount = 5;
    for (let index = 0; index < examplesCount; index++) {
        const userAnswer = parseInt(prompt(`${multChecker.generateExample()}`) ?? '');
        const isCorrect = multChecker.checkExampleResult(userAnswer);
        if (isCorrect)
            alert('Правильно');
        else
            alert('Не правильно');
    }
    alert(multChecker.render());
}
//==========================================================================================================================
// Задача 4. Розробити клас Baner
// Поля
// Масив об’єктів(графічних зображень та посилань на сайти)
// методи
// Метод випадкового вибору об’єкта(графічного зображення та посилання)
// Метод виведення випадкового банера
if (confirm('Почнемо? Задача № 4')) {
    class Baner {
        // Масив об’єктів(графічних зображень та посилань на сайти)
        banners;
        constructor(banners) {
            this.banners = banners;
        }
        // Метод випадкового вибору об’єкта(графічного зображення та посилання)
        selectRandomBanner() {
            const minIndex = 0;
            const maxIndex = this.banners.length - 1;
            const randomIndex = Math.floor(Math.random() * (maxIndex - minIndex + 1) + minIndex);
            return this.banners[randomIndex];
        }
        // Метод виведення випадкового банера
        displayRandomBanner() {
            const randomBanner = this.selectRandomBanner();
            document.write(`
			<a href="${randomBanner.websiteLink}">
				<img src="${randomBanner.graphicImage}" alt="Банер">
			</a>
			`);
        }
    }
    const banners = [
        {
            graphicImage: 'img/banner-news.svg',
            websiteLink: 'https://www.ukr.net/',
        },
        {
            graphicImage: 'img/banner-shop.svg',
            websiteLink: 'https://rozetka.com.ua/',
        },
        {
            graphicImage: 'img/banner-weather.svg',
            websiteLink: 'https://sinoptik.ua/',
        },
    ];
    const baner = new Baner(banners);
    baner.displayRandomBanner();
}
//==========================================================================================================================
// Задача 5. Розробити клас «Керівник танців»
// Поля
// Масив імен хлопців
// Масив імен дівчат
// Методи
// Метод випадкового вибору імені хлопця
// Метод випадкового вибору імені дівчини
// Метод виведення пари для танців
// Метод run, який ініціює через кожні 5 секунд виведення нової пари для танців
if (confirm('Почнемо? Задача № 5')) {
    class DanceInstructor {
        // Масив імен хлопців
        boysNames;
        // Масив імен дівчат
        girlsNames;
        constructor(boysNames, girlsNames) {
            this.boysNames = boysNames;
            this.girlsNames = girlsNames;
        }
        // Метод випадкового вибору імені хлопця
        selectRandomBoyName() {
            const minIndex = 0;
            const maxIndex = this.boysNames.length - 1;
            const randomIndex = Math.floor(Math.random() * (maxIndex - minIndex + 1) + minIndex);
            return this.boysNames[randomIndex];
        }
        // Метод випадкового вибору імені дівчини
        selectRandomGirlName() {
            const minIndex = 0;
            const maxIndex = this.girlsNames.length - 1;
            const randomIndex = Math.floor(Math.random() * (maxIndex - minIndex + 1) + minIndex);
            return this.girlsNames[randomIndex];
        }
        // Метод виведення пари для танців
        displayDancePair() {
            const randomBoyName = this.selectRandomBoyName();
            const randomGirlName = this.selectRandomGirlName();
            console.log(`${randomBoyName} танцює з ${randomGirlName}`);
        }
        // Метод run, який ініціює через кожні 5 секунд виведення нової пари для танців
        run(delay, pairsCount) {
            let shownPairs = 0;
            const intervalId = setInterval(() => {
                this.displayDancePair();
                shownPairs++;
                if (shownPairs === pairsCount) {
                    clearInterval(intervalId);
                }
            }, delay);
        }
    }
    const boysNames = ["Олександр", "Іван", "Олексій"];
    const girlsNames = ["Поліна", "Ольга", "Яна"];
    const danceInstructor = new DanceInstructor(boysNames, girlsNames);
    const delay = 5000;
    const pairsCount = 5;
    danceInstructor.run(delay, pairsCount);
}
//==========================================================================================================================
