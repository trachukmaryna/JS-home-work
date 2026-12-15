"use strict";
// Задача № 1.
// Гараж-майстерня.
// - Власник гаража
// - Адреса:
//		 - місто
//		 - вулиця
//		 - номер
// - масив автомобілів (марка, номер, тип поломки, телефон власника)
if (confirm('Почнемо? Задача № 1 "Гараж-майстерня"')) {
    class Address {
        city;
        street;
        houseNumber;
        constructor(city, street, houseNumber) {
            this.city = city;
            this.street = street;
            this.houseNumber = houseNumber;
            if (!this.city || !this.street || !isFinite(this.houseNumber) || this.houseNumber <= 0)
                throw new Error("Некоректна адреса");
        }
        toString() {
            return `Місто: ${this.city}, вулиця: ${this.street}, номер будинку: ${this.houseNumber}`;
        }
    }
    class Car {
        carBrand;
        licensePlateNumber;
        _typeOfBreakdown;
        ownerPhoneNumber;
        constructor(carBrand, licensePlateNumber, _typeOfBreakdown, ownerPhoneNumber) {
            this.carBrand = carBrand;
            this.licensePlateNumber = licensePlateNumber;
            this._typeOfBreakdown = _typeOfBreakdown;
            this.ownerPhoneNumber = ownerPhoneNumber;
            if (!carBrand)
                throw new Error("Невказана марка автомобіля");
            if (!licensePlateNumber)
                throw new Error("Невказаний номер автомобіля");
            if (!_typeOfBreakdown)
                throw new Error("Невказаний тип поломки");
            if (!ownerPhoneNumber)
                throw new Error("Невказаний власник автомобіля");
        }
        get typeOfBreakdown() {
            return this._typeOfBreakdown;
        }
        set typeOfBreakdown(newTypeOfBreakdown) {
            if (!newTypeOfBreakdown)
                throw new Error("Порожній тип поломки!");
            this._typeOfBreakdown = newTypeOfBreakdown;
        }
        toString() {
            return `Марка автомобіля:${this.carBrand}, номер автомобіля:${this.licensePlateNumber}, тип поломки:${this._typeOfBreakdown} , телефон власника:${this.ownerPhoneNumber} `;
        }
    }
    class Garage {
        owner;
        address;
        #cars = [];
        constructor(owner, city, street, houseNumber) {
            this.owner = owner;
            if (!owner)
                throw new Error("Невказаний власник гаражу");
            this.address = new Address(city, street, houseNumber);
        }
        get cars() {
            return [...this.#cars];
        }
        parkCarInGarage(newCar) {
            if (this.#cars.some((car) => car.licensePlateNumber === newCar.licensePlateNumber))
                throw new Error("Така машина вже в гаражі");
            this.#cars.push(newCar);
        }
        removeCarFromGarage(carNumber) {
            if (!this.#cars.some((car) => car.licensePlateNumber === carNumber))
                throw new Error("Такої машини в гаражі немає");
            this.#cars = this.#cars.filter((car) => car.licensePlateNumber !== carNumber);
        }
        toString() {
            return `Адреса гаражу: ${this.address}, власник ${this.owner}, машини в гаражі ${this.#cars.join('; ')}`;
        }
    }
    try {
        const car1 = new Car('Audi', 'AO6123KO', 'Не заводиться', '+3803455226544');
        const car2 = new Car('Toyota', 'AE7523ВК', 'Не горять фари', '+3803485216963');
        const car3 = new Car('Volkswagen', 'СВ3645ДП', 'Не працює пічка', '+380384521268');
        const garage = new Garage('Сергій', 'Кривий Ріг', 'Незалежності України', 5);
        garage.parkCarInGarage(car1);
        garage.parkCarInGarage(car2);
        garage.parkCarInGarage(car3);
        car1.typeOfBreakdown = 'Розряджений акумулятор';
        garage.removeCarFromGarage('AE7523ВК');
        console.log(garage.toString());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
// Задача № 2
// Створити клас, що дозволяє виконувати такі операції над масивами:
// знаходження кількості додатних,
// кількості від’ємних,
// кількість входжень деякого числа(статичні методи)
if (confirm('Почнемо? Задача № 2')) {
    class ArrayOperations {
        static countPositiveElements(array) {
            let positiveCount = 0;
            for (const element of array) {
                if (element > 0)
                    positiveCount++;
            }
            return positiveCount;
        }
        static countNegativeElements(array) {
            let negativeCount = 0;
            for (const element of array) {
                if (element < 0)
                    negativeCount++;
            }
            return negativeCount;
        }
        static countOccurrences(array, targetNumber) {
            let matchCount = 0;
            for (const element of array) {
                if (element === targetNumber)
                    matchCount++;
            }
            return matchCount;
        }
    }
    try {
        const array = [18, 25, 33, 10, 14, 18, -5, 95, 14, 25, 18, -10];
        const positiveCount = ArrayOperations.countPositiveElements(array);
        const negativeCount = ArrayOperations.countNegativeElements(array);
        const targetNumber = 18;
        const occurrencesCount = ArrayOperations.countOccurrences(array, targetNumber);
        console.log(`Кількість позитивних чисел: ${positiveCount}, кількість негативних  ${negativeCount}, кількість входжень числа ${targetNumber} складає ${occurrencesCount}`);
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
// Задача № 3
// Створити службове авто (водій, марка, номер).
// Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.
if (confirm('Почнемо? Задача № 3')) {
    class Car {
        driver;
        brand;
        number;
        constructor(driver, brand, number) {
            this.driver = driver;
            this.brand = brand;
            this.number = number;
            if (!driver)
                throw new Error("Невказаний водій");
            if (!brand)
                throw new Error("Невказана марка авто");
            if (!number)
                throw new Error("Невказаний номер авто");
        }
        toString() {
            return `${this.driver} ${this.brand} ${this.number}`;
        }
    }
    class CompanyCar {
        static #carObject;
        car;
        constructor(car) {
            if (CompanyCar.#carObject)
                return CompanyCar.#carObject;
            this.car = car;
            CompanyCar.#carObject = this;
        }
        toString() {
            return `Company Car: ${this.car}`;
        }
    }
    try {
        const auto = new Car('Петро', 'Audi', 'AE3548FR');
        const companyAuto = new CompanyCar(auto);
        const newAuto = new Car('Сергій', 'Volkswagen', 'AE3548FR');
        const newCompanyAuto = new CompanyCar(newAuto);
        console.log(`${companyAuto}`);
        console.log(`${newCompanyAuto}`);
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
//Задача № 4
// Створити клас Нагадувач.
// Кожні вказані кількості секунд(використати setInterval) програма нагадує про якусь подію(це просто текст)
// і також виводиться порядковий номер скільки раз вже нагадування було.
// Зробити так, щоб неможна було зробити одночасно декілька об’єктів - нагадувачів.
// Методи зупинки таймера, метод зміни повідомлення без зупинки таймера.
if (confirm('Почнемо? Задача № 4')) {
    class Reminder {
        static #reminderObject;
        #numberOfSeconds = 0;
        #message = '';
        #count = 0;
        #timerId = 0;
        constructor(numberOfSeconds, message) {
            if (Reminder.#reminderObject)
                return Reminder.#reminderObject;
            if (!isFinite(numberOfSeconds) || numberOfSeconds <= 0)
                throw new Error("Некоректна кількість секунд");
            if (!message)
                throw new Error("Пусте повідомлення");
            this.#numberOfSeconds = numberOfSeconds;
            this.#message = message;
            Reminder.#reminderObject = this;
        }
        get numberOfSeconds() {
            return this.#numberOfSeconds;
        }
        get message() {
            return this.#message;
        }
        set message(newMessage) {
            if (!newMessage)
                throw new Error("Пусте повідомлення");
            this.#message = newMessage;
        }
        startReminder() {
            this.#timerId = setInterval(() => {
                this.#count++;
                console.log(`${this.#message}. Кількість нагадувань ${this.#count}`);
            }, this.#numberOfSeconds * 1000);
        }
        stopReminder() {
            clearInterval(this.#timerId);
            console.log('Зупинено!');
        }
        toString() {
            return `Повідомлення ${this.#message}. Кількість нагадувань ${this.#count}`;
        }
    }
    try {
        const numberOfSeconds = 3;
        const message = 'Випий води!';
        const reminder = new Reminder(numberOfSeconds, message);
        reminder.startReminder();
        setTimeout(() => {
            reminder.stopReminder();
            console.log(reminder.toString());
        }, 10000);
        setTimeout(() => {
            reminder.message = 'Розімнись!';
        }, 5000);
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
//Задача № 5
//Склад.
// База товарів, які зберігаються на складі: назва товару, одиниця виміру, кількість, фірма виробник (назва, реєстраційний номер).
// Організувати реєстрацію/відвантаження товарів, фільтрація за назвою товару, фільтрація за назвою фірми
if (confirm('Почнемо? Задача № 5')) {
    let UnitOfMeasurement;
    (function (UnitOfMeasurement) {
        UnitOfMeasurement["kg"] = "\u043A\u0433";
        UnitOfMeasurement["pcs"] = "\u0448\u0442";
        UnitOfMeasurement["liter"] = "\u043B\u0456\u0442\u0440";
    })(UnitOfMeasurement || (UnitOfMeasurement = {}));
    class ManufacturingFirm {
        companyName;
        registrationNumber;
        constructor(companyName, registrationNumber) {
            this.companyName = companyName;
            this.registrationNumber = registrationNumber;
            if (!companyName)
                throw new Error("Не вказана назва фірми виробника");
            if (!registrationNumber)
                throw new Error("Не вказаний реєстраційний номер фірми виробника");
        }
        toString() {
            return `назва фірми: ${this.companyName}, реєстраційний номер: ${this.registrationNumber}`;
        }
    }
    class Product {
        productName;
        unitOfMeasurement;
        _numberOfProducts;
        manufacturingFirm;
        constructor(productName, unitOfMeasurement, _numberOfProducts, manufacturingFirm) {
            this.productName = productName;
            this.unitOfMeasurement = unitOfMeasurement;
            this._numberOfProducts = _numberOfProducts;
            this.manufacturingFirm = manufacturingFirm;
            if (!productName)
                throw new Error("Некоректна назва товару");
            if (!isFinite(_numberOfProducts) || _numberOfProducts <= 0)
                throw new Error("Некоректна кількість товару");
        }
        get numberOfProducts() {
            return this._numberOfProducts;
        }
        set numberOfProducts(newNumberOfProducts) {
            if (!isFinite(newNumberOfProducts) || newNumberOfProducts < 0)
                throw new Error("Некоректна кількість продуктів");
            this._numberOfProducts = newNumberOfProducts;
        }
        toString() {
            return `Назва товару: ${this.productName} <br> Одиниці виміру: ${this.unitOfMeasurement} <br> Кількість: ${this._numberOfProducts} <br> Фірма виробник: ${this.manufacturingFirm} `;
        }
    }
    class Warehouse {
        #products = [];
        productSearch(productName, registrationNumber) {
            return this.#products.find((product) => product.productName === productName && product.manufacturingFirm.registrationNumber === registrationNumber);
        }
        arrivalAtWarehouse(product) {
            const searchProduct = this.productSearch(product.productName, product.manufacturingFirm.registrationNumber);
            if (searchProduct)
                searchProduct.numberOfProducts += product.numberOfProducts;
            else
                this.#products.push(product);
        }
        quantityCheck(productName, registrationNumber, numberOfProducts) {
            if (!isFinite(numberOfProducts) || numberOfProducts <= 0)
                throw new Error("Некоректна кількість товару");
            const searchProduct = this.productSearch(productName, registrationNumber);
            if (!searchProduct)
                throw new Error("Такого товару немає на складі");
            if (searchProduct.numberOfProducts < numberOfProducts)
                throw new Error("Недостатня кількість товару");
            return searchProduct;
        }
        withdrawalFromWarehouse(product) {
            const searchProduct = this.quantityCheck(product.productName, product.manufacturingFirm.registrationNumber, product.numberOfProducts);
            searchProduct.numberOfProducts -= product.numberOfProducts;
        }
        filteringByProductName(productName) {
            return this.#products.filter((product) => product.productName === productName);
        }
        filteringByCompanyName(companyName) {
            return this.#products.filter((product) => product.manufacturingFirm.companyName === companyName);
        }
        toString() {
            return `Товари на складі: ${this.#products.join("<br><br>")}`;
        }
    }
    try {
        const firm1 = new ManufacturingFirm('Злагода', '12345566');
        const firm2 = new ManufacturingFirm('Ліптон', '335545555');
        const product1 = new Product('Молоко', UnitOfMeasurement.liter, 100, firm1);
        const product2 = new Product('Чай', UnitOfMeasurement.pcs, 500, firm2);
        const product3 = new Product('Молоко', UnitOfMeasurement.liter, 80, firm1);
        const warehouse = new Warehouse();
        warehouse.arrivalAtWarehouse(product1);
        warehouse.arrivalAtWarehouse(product2);
        warehouse.arrivalAtWarehouse(product3);
        const productWithdrawal1 = new Product('Молоко', UnitOfMeasurement.liter, 20, firm1);
        const productWithdrawal2 = new Product('Чай', UnitOfMeasurement.pcs, 100, firm2);
        warehouse.withdrawalFromWarehouse(productWithdrawal1);
        warehouse.withdrawalFromWarehouse(productWithdrawal2);
        console.log(warehouse.filteringByProductName('Молоко'));
        console.log(warehouse.filteringByCompanyName('Ліптон'));
        console.log(warehouse.toString());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
// Задача № 6
// Задача. TMoney.
// Сума повинна зберігатися
// у вигляді доларового еквіваленту.
// Реалізувати методи:
// - додавання суми (додаємо гривні)
// - вилучення суми (вилучаємо гривні)
// - виведення курсу долара
// Курс долара зберігати
// у статичному полі
if (confirm('Почнемо? Задача № 6')) {
    class TMoney {
        _amountInDollarEquivalent;
        static #dollarExchangeRate = 45.43;
        constructor(_amountInDollarEquivalent = 0) {
            this._amountInDollarEquivalent = _amountInDollarEquivalent;
            if (!isFinite(_amountInDollarEquivalent) || _amountInDollarEquivalent < 0)
                throw new Error("Некорктна сума");
        }
        get amountInDollarEquivalent() {
            return this._amountInDollarEquivalent;
        }
        static get dollarExchangeRate() {
            return TMoney.#dollarExchangeRate;
        }
        static set dollarExchangeRate(newDollarExchangeRate) {
            if (!isFinite(newDollarExchangeRate) || newDollarExchangeRate <= 0)
                throw new Error("Некорктний курс");
            TMoney.#dollarExchangeRate = newDollarExchangeRate;
        }
        convetToDollars(sum) {
            if (!isFinite(sum) || sum <= 0)
                throw new Error("Некоректна сума");
            return sum / TMoney.dollarExchangeRate;
        }
        hryvniaAddition(sum) {
            this._amountInDollarEquivalent += this.convetToDollars(sum);
        }
        hryvniasWithdrawing(sum) {
            const amountInDollars = this.convetToDollars(sum);
            if (amountInDollars > this._amountInDollarEquivalent)
                throw new Error("Недостатньо коштів для зняття");
            this._amountInDollarEquivalent -= amountInDollars;
        }
        toString() {
            return `Загальна сума ${this._amountInDollarEquivalent.toFixed(2)}; курс доллара до гривні: ${TMoney.#dollarExchangeRate}`;
        }
    }
    try {
        const amountInDollarEquivalent = 800;
        const tMoney = new TMoney(amountInDollarEquivalent);
        const sumToAdd = 350;
        tMoney.hryvniaAddition(sumToAdd);
        const sumToWithdrawing = 200;
        tMoney.hryvniasWithdrawing(sumToWithdrawing);
        console.log(TMoney.dollarExchangeRate);
        console.log(tMoney.toString());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
//Задача № 7
// Система логування.
// Підраховувати:
// - кількість помилок
// - кількість попереджень
// - кількість повідомлень
// за допомогою статичних полів
if (confirm('Почнемо? Задача № 7')) {
    class Logging {
        static #errors = 0;
        static #warnings = 0;
        static #messages = 0;
        static checkForEmptyText(text) {
            if (!text)
                throw new Error("Порожній текст методу");
        }
        static errorLogging(errorText) {
            Logging.checkForEmptyText(errorText);
            Logging.#errors += 1;
            console.log(`Помилка: ${errorText}`);
        }
        static warningLogging(warningText) {
            Logging.checkForEmptyText(warningText);
            Logging.#warnings += 1;
            console.log(`Попередження: ${warningText}`);
        }
        static messageLogging(messageText) {
            Logging.checkForEmptyText(messageText);
            Logging.#messages += 1;
            console.log(`Повідомлення: ${messageText}`);
        }
        static showStatistics() {
            return `Кількість помилок: ${Logging.#errors}, кількість попереджень: ${Logging.#warnings}, кількість повідомлень: ${Logging.#messages}`;
        }
    }
    try {
        Logging.errorLogging('Помилка 1');
        Logging.errorLogging('Помилка 2');
        Logging.errorLogging('Помилка 3');
        Logging.warningLogging('Попередження 1');
        Logging.messageLogging('Повідомлення 1');
        Logging.messageLogging('Повідомлення 2');
        console.log(Logging.showStatistics());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
//Задача № 8
// Онлайн магазин
// - Назва магазину
// - список продавців (id продавця, ПІБ, рік реєстрації, рейтинг)
// - список покупців (id покупця,ПІБ, рейтинг, кількість покупок)
// - список складів (id складу, номер складу, адреса)
// - список товарів (назва, ціна, id продавця, id складу)
if (confirm('Почнемо? Задача № 8')) {
    class Seller {
        fullName;
        yearOfRegistration;
        rating;
        id;
        static #nextId = 1;
        static maxRating = 5;
        constructor(fullName, yearOfRegistration, rating) {
            this.fullName = fullName;
            this.yearOfRegistration = yearOfRegistration;
            this.rating = rating;
            if (!isFinite(yearOfRegistration) || yearOfRegistration > new Date().getFullYear() || yearOfRegistration <= 0)
                throw new Error("Некоректний рік");
            if (!isFinite(rating) || rating < 0)
                throw new Error("Некоректний рейтинг");
            if (rating > Seller.maxRating)
                throw new Error("Некоректна оцінка");
            if (!fullName)
                throw new Error("Некоректний П.І.Б.");
            this.id = Seller.#nextId++;
        }
        toString() {
            return `ID продавця: ${this.id}, П.І.Б.: ${this.fullName}, рік реєстрації: ${this.yearOfRegistration}, рейтинг: ${this.rating}`;
        }
    }
    class Buyer {
        fullName;
        rating;
        numberOfPurchases;
        id;
        static #nextId = 1;
        static maxRating = 5;
        constructor(fullName, rating, numberOfPurchases) {
            this.fullName = fullName;
            this.rating = rating;
            this.numberOfPurchases = numberOfPurchases;
            if (!isFinite(rating) || rating < 0)
                throw new Error("Некоректний рейтинг");
            if (rating > Buyer.maxRating)
                throw new Error("Некоректна оцінка");
            if (!fullName)
                throw new Error("Некоректний П.І.Б.");
            if (!isFinite(numberOfPurchases) || numberOfPurchases < 0)
                throw new Error("Некоректна кількість покупок");
            this.id = Buyer.#nextId++;
        }
        toString() {
            return `ID покупця: ${this.id}, П.І.Б.: ${this.fullName}, рейтинг: ${this.rating}, кількість покупок: ${this.numberOfPurchases}`;
        }
    }
    class Warehouse {
        warehouseNumber;
        warehouseAddress;
        id;
        static #nextId = 1;
        constructor(warehouseNumber, warehouseAddress) {
            this.warehouseNumber = warehouseNumber;
            this.warehouseAddress = warehouseAddress;
            if (!isFinite(warehouseNumber) || warehouseNumber <= 0)
                throw new Error("Некоректний номер складу");
            if (!warehouseAddress)
                throw new Error("Некоректна адреса");
            this.id = Warehouse.#nextId++;
        }
        toString() {
            return `ID складу: ${this.id}, номер складу: ${this.warehouseNumber}, адреса: ${this.warehouseAddress}`;
        }
    }
    class Product {
        nameProduct;
        price;
        sellerId;
        warehouseId;
        id;
        static #nextId = 1;
        constructor(nameProduct, price, sellerId, warehouseId) {
            this.nameProduct = nameProduct;
            this.price = price;
            this.sellerId = sellerId;
            this.warehouseId = warehouseId;
            if (!nameProduct)
                throw new Error("Некоректна назва товару");
            if (!isFinite(price) || price <= 0)
                throw new Error("Некоректна ціна товару");
            if (!isFinite(sellerId) || sellerId <= 0)
                throw new Error("Некоректний Id продавця");
            if (!isFinite(warehouseId) || warehouseId <= 0)
                throw new Error("Некоректний Id складу");
            this.id = Product.#nextId++;
        }
        toString() {
            return `Назва товару: ${this.nameProduct}, ціна: ${this.price}, id продавця: ${this.sellerId}, id складу: ${this.warehouseId}`;
        }
    }
    class Store {
        nameStore;
        #sellers = [];
        #buyers = [];
        #warehouses = [];
        #products = [];
        constructor(nameStore) {
            this.nameStore = nameStore;
            if (!nameStore)
                throw new Error("Некоректна назва");
        }
        get sellers() {
            return [...this.#sellers];
        }
        get buyers() {
            return [...this.#buyers];
        }
        get warehouses() {
            return [...this.#warehouses];
        }
        get products() {
            return [...this.#products];
        }
        checkSellerExists(sellerId) {
            if (!this.#sellers.some((seller) => seller.id === sellerId))
                throw new Error("Продавця з таким id не існує");
        }
        checkWarehouseExists(warehouseId) {
            if (!this.#warehouses.some((warehouse) => warehouse.id === warehouseId))
                throw new Error("Складу з таким id не існує");
        }
        addSeller(seller) {
            this.#sellers.push(seller);
        }
        addBuyer(buyer) {
            this.#buyers.push(buyer);
        }
        addWarehouse(warehouse) {
            this.#warehouses.push(warehouse);
        }
        addProduct(product) {
            this.checkSellerExists(product.sellerId);
            this.checkWarehouseExists(product.warehouseId);
            this.#products.push(product);
        }
        toString() {
            return `Назва магазину: ${this.nameStore}, продавці: ${this.#sellers.join('; ')}, покупці: ${this.#buyers.join('; ')}, склади: ${this.#warehouses.join('; ')}, продукти: ${this.#products.join('; ')}`;
        }
    }
    try {
        const seller1 = new Seller("Продавець 1", 2012, 4);
        const seller2 = new Seller("Продавець 2", 2015, 5);
        const seller3 = new Seller("Продавець 3", 2025, 3);
        const buyer1 = new Buyer('Покупець 1', 4, 10);
        const buyer2 = new Buyer('Покупець 2', 5, 50);
        const warehouse1 = new Warehouse(1, 'Кривий Ріг, вул. Свободи 255');
        const warehouse2 = new Warehouse(2, 'Київ, вул. Незалежності 3');
        const warehouse3 = new Warehouse(3, 'Ужгород, вул. Набережна Незалежності 1');
        const product1 = new Product('Молоко', 30, 1, 2);
        const product2 = new Product('Хліб', 50, 2, 3);
        const product3 = new Product('Чай', 100, 3, 1);
        const shop = new Store('Магазин');
        shop.addSeller(seller1);
        shop.addSeller(seller2);
        shop.addSeller(seller3);
        shop.addBuyer(buyer1);
        shop.addBuyer(buyer2);
        shop.addWarehouse(warehouse1);
        shop.addWarehouse(warehouse2);
        shop.addWarehouse(warehouse3);
        shop.addProduct(product1);
        shop.addProduct(product2);
        shop.addProduct(product3);
        console.log(`${shop}`);
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
