"use strict";
// "Наплічник"
// Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10 кг.
if (confirm('Почнемо? Задача "Наплічник"')) {
    class Backpack {
        #weight = 0;
        #items = [];
        #maxWeightBackpack;
        constructor(maxWeightBackpack) {
            if (maxWeightBackpack <= 0)
                throw new Error("Некоректна максимальна вага рюкзака");
            this.#maxWeightBackpack = maxWeightBackpack;
        }
        //Weight
        get weight() {
            return this.#weight;
        }
        //Items
        get items() {
            return [...this.#items];
        }
        //MaxcWeightcBackpack
        get maxWeightBackpack() {
            return this.#maxWeightBackpack;
        }
        //------------------------------------------
        addToBackpack(itemWeight, itemName) {
            if (!isFinite(itemWeight))
                throw new Error("Введена некоректна вага предмета");
            if (!itemName)
                throw new Error("Введена некоректна назва предмета");
            if (itemWeight <= 0)
                throw new Error("Некоректна вага предмету");
            if (this.#weight + itemWeight > this.maxWeightBackpack)
                throw new Error("Не влазить у рюкзак");
            this.#weight = this.#weight + itemWeight;
            this.#items.push(itemName);
        }
        //------------------------------------------
        toString() {
            return `Вага речей у наплічнику ${this.#weight}, перелік речей ${this.#items}, максимальна вага наплічника ${this.#maxWeightBackpack} `;
        }
    }
    try {
        const itemWeight = parseFloat(prompt("Введіть вагу предмету") ?? '');
        const itemName = prompt("Введіть назву предмету") ?? '';
        const maxWeightBackpack = 10;
        const backpack = new Backpack(maxWeightBackpack);
        backpack.addToBackpack(itemWeight, itemName);
        console.log(`${backpack}`);
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'}`);
    }
}
//==========================================================================================================================
// "Магазин"
// Клас із полями #stock (масив з товарами (назва, кількість)) і #revenue. Дозвольте продавати товар, якщо є запас.
if (confirm('Почнемо? Задача "Магазин"')) {
    class Store {
        #stock = [];
        #revenue = 0;
        //Stock
        get stock() {
            return JSON.parse(JSON.stringify(this.#stock));
        }
        //Revenue
        get revenue() {
            return this.#revenue;
        }
        //-----------------------------------------
        addProductToStore(product) {
            if (!product.name)
                throw new Error("Некоректна назва товару");
            if (!isFinite(product.quantity) || product.quantity <= 0)
                throw new Error("Некоректна кількість товару");
            if (!isFinite(product.price) || product.price <= 0)
                throw new Error("Некоректна ціна товару");
            const stockProduct = this.#stock.find((stockProduct) => stockProduct.name === product.name);
            if (stockProduct)
                stockProduct.quantity += product.quantity;
            else
                this.#stock.push(JSON.parse(JSON.stringify(product)));
        }
        //-----------------------------------------
        sellProduct(productName, purchaseQuantity) {
            if (!productName)
                throw new Error("Введена некоректна назва товару");
            if (!isFinite(purchaseQuantity) || purchaseQuantity <= 0)
                throw new Error("Введена некоректна кількість товару");
            const productToSell = this.#stock.find((stockProduct) => stockProduct.name === productName);
            if (!productToSell)
                throw new Error("Такого товару в магазині немає");
            if (productToSell.quantity < purchaseQuantity)
                throw new Error("Такої кількості товару немає в магазині");
            productToSell.quantity -= purchaseQuantity;
            const purchaseCost = purchaseQuantity * productToSell.price;
            this.#revenue += purchaseCost;
        }
        //-----------------------------------------
        toString() {
            const productList = this.#stock.map((product) => `name : ${product.name}, quantity:${product.quantity},price: ${product.price}`);
            return `Товари ${productList.join("; ")}. Виручка ${this.#revenue.toFixed(2)}`;
        }
    }
    try {
        const store = new Store();
        const product1 = {
            name: 'APPLE',
            quantity: 50,
            price: 25.90
        };
        const product2 = {
            name: 'ORANGE',
            quantity: 35,
            price: 180.00
        };
        store.addProductToStore(product1);
        store.addProductToStore(product2);
        const productName = prompt("Введіть назву товару")?.toUpperCase() ?? '';
        const purchaseQuantity = parseFloat(prompt("Введіть кількість товару") ?? '');
        store.sellProduct(productName, purchaseQuantity);
        console.log(store.toString());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'}`);
    }
}
//==========================================================================================================================
// "Піцерія"
// Клас із полями #ingredients і #orders. Замовлення можливі, якщо є інгредієнти.
if (confirm('Почнемо? Задача "Піцерія"')) {
    class Pizzeria {
        #ingredients = [];
        #orders = 0;
        #pizzas;
        constructor(pizzas) {
            this.#pizzas = JSON.parse(JSON.stringify(pizzas));
        }
        //Ingredients
        get ingredients() {
            return JSON.parse(JSON.stringify(this.#ingredients));
        }
        //Orders
        get orders() {
            return this.#orders;
        }
        //Pizza
        get pizza() {
            return JSON.parse(JSON.stringify(this.#pizzas));
        }
        //----------------------------------------------------------------------
        addIngredients(ingredient) {
            if (!ingredient.name)
                throw new Error("Некоректна назва інгрідієнту");
            if (!isFinite(ingredient.quantity) || ingredient.quantity <= 0)
                throw new Error("Некоректна кількість інгрідієнту");
            const stockIngredient = this.#ingredients.find((stockProduct) => stockProduct.name === ingredient.name);
            if (stockIngredient)
                stockIngredient.quantity += ingredient.quantity;
            else
                this.#ingredients.push(JSON.parse(JSON.stringify(ingredient)));
        }
        //----------------------------------------------------------------------
        order(pizzaName, pizzaCount) {
            if (!pizzaName)
                throw new Error("Введена некоректна назва піцци");
            if (!isFinite(pizzaCount) || pizzaCount <= 0 || !Number.isInteger(pizzaCount))
                throw new Error("Введена некоректна кількість піц");
            const pizzaToSell = this.#pizzas.find((stockPizza) => stockPizza.name === pizzaName);
            if (!pizzaToSell)
                throw new Error("Такої піцци в продажу немає");
            for (const recipeIngredient of pizzaToSell.ingredients) {
                const ingredientInStock = this.#ingredients.find((ingredientInStock) => ingredientInStock.name === recipeIngredient.name);
                if (!ingredientInStock)
                    throw new Error("Такий інгрідієнт відсутній");
                if (ingredientInStock.quantity < recipeIngredient.quantity * pizzaCount)
                    throw new Error("Такої кількості інгрідієнту немає");
            }
            for (const recipeIngredient of pizzaToSell.ingredients) {
                const ingredientInStock = this.#ingredients.find((ingredientInStock) => ingredientInStock.name === recipeIngredient.name);
                if (ingredientInStock) {
                    ingredientInStock.quantity -= recipeIngredient.quantity * pizzaCount;
                }
            }
            this.#orders += pizzaCount;
        }
        //----------------------------------------------------------------------
        toString() {
            const pizzaMenu = this.#pizzas.map((pizza) => `name : ${pizza.name}, cost:${pizza.cost}`);
            return `Меню: ${pizzaMenu.join("; ")}`;
        }
    }
    try {
        const pizzas = [
            {
                name: 'МАРГАРИТА',
                cost: 160.00,
                ingredients: [
                    {
                        name: 'ПОМІДОР',
                        quantity: 20,
                    },
                    {
                        name: 'МОЦАРЕЛА',
                        quantity: 50,
                    },
                    {
                        name: 'БАЗИЛІК',
                        quantity: 10,
                    },
                ]
            },
            {
                name: 'ГАВАЙСЬКА',
                cost: 200.00,
                ingredients: [
                    {
                        name: 'ПОМІДОР',
                        quantity: 20,
                    },
                    {
                        name: 'МОЦАРЕЛА',
                        quantity: 50,
                    },
                    {
                        name: 'М\'ЯСО',
                        quantity: 100,
                    },
                    {
                        name: 'АНАНАС',
                        quantity: 85,
                    },
                ]
            }
        ];
        const ingredients = [
            {
                name: 'ПОМІДОР',
                quantity: 20,
            },
            {
                name: 'МОЦАРЕЛА',
                quantity: 50,
            },
            {
                name: 'БАЗИЛІК',
                quantity: 10,
            },
            {
                name: 'М\'ЯСО',
                quantity: 100,
            },
            {
                name: 'АНАНАС',
                quantity: 85,
            },
        ];
        const pizzeria = new Pizzeria(pizzas);
        for (const ingredient of ingredients) {
            pizzeria.addIngredients(ingredient);
        }
        const pizzaName = prompt("Введіть назву піцци")?.toUpperCase() ?? '';
        const pizzaCount = parseFloat(prompt("Введіть кількість піцц") ?? '');
        pizzeria.order(pizzaName, pizzaCount);
        console.log(pizzeria.toString());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'}`);
    }
}
//==========================================================================================================================
// Задача 1. Створити клас TDate для роботи із датами у форматі “день.місяць.рік”.
// Дата представляється структурою із трьома полями.
// Реалізувати методи збільшення / зменшення дати на певну кількість днів, місяців чи років.
// Введення та виведення дати реалізувати за допомогою методу  toString.
if (confirm('Почнемо? Задача № 1')) {
    class TDate {
        #date;
        constructor(date) {
            this.#validateDate(date);
            this.#date = { ...date };
        }
        //--------------------------------------------------------------
        get date() {
            return { ...this.#date };
        }
        //--------------------------------------------------------------
        #getDaysInMonth(month, year) {
            const daysInMonths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
            if (year % 4 === 0)
                daysInMonths[1] = 29;
            return daysInMonths[month - 1];
        }
        //--------------------------------------------------------------
        #validateDate(date) {
            if (date.month <= 0 || date.month > 12)
                throw new Error("Некоректний місяць");
            if (date.year <= 0)
                throw new Error("Некоректний рік");
            const daysInMonths = this.#getDaysInMonth(date.month, date.year);
            if (date.day <= 0 || date.day > daysInMonths)
                throw new Error("Некоректний день");
        }
        //--------------------------------------------------------------
        addYears(yearsCount) {
            if (!isFinite(yearsCount) || yearsCount <= 0 || !Number.isInteger(yearsCount))
                throw new Error("Некоректна кількість років");
            this.#date.year += yearsCount;
            const countDay = this.#getDaysInMonth(this.#date.month, this.#date.year);
            if (this.#date.day > countDay)
                this.#date.day = countDay;
        }
        //--------------------------------------------------------------
        subtractYears(yearsCount) {
            if (!isFinite(yearsCount) || yearsCount <= 0 || !Number.isInteger(yearsCount) || yearsCount >= this.#date.year)
                throw new Error("Некоректна кількість років");
            this.#date.year -= yearsCount;
            const countDay = this.#getDaysInMonth(this.#date.month, this.#date.year);
            if (this.#date.day > countDay)
                this.#date.day = countDay;
        }
        //--------------------------------------------------------------
        addMonths(monthsCount) {
            if (!isFinite(monthsCount) || monthsCount <= 0 || !Number.isInteger(monthsCount))
                throw new Error("Некоректна кількість місяців");
            const monthsFromYearStart = (this.#date.month - 1) + monthsCount;
            const yearsToAdd = Math.floor(monthsFromYearStart / 12);
            const newMonth = (monthsFromYearStart % 12) + 1;
            this.#date.year += yearsToAdd;
            this.#date.month = newMonth;
            const countDay = this.#getDaysInMonth(this.#date.month, this.#date.year);
            if (this.#date.day > countDay)
                this.#date.day = countDay;
        }
        //--------------------------------------------------------------
        subtractMonths(monthsCount) {
            if (!isFinite(monthsCount) || monthsCount <= 0 || !Number.isInteger(monthsCount))
                throw new Error("Некоректна кількість місяців");
            const wholeYears = Math.floor(monthsCount / 12);
            const remainingMonths = monthsCount % 12;
            this.#date.year -= wholeYears;
            if (remainingMonths < this.#date.month)
                this.#date.month -= remainingMonths;
            else {
                this.#date.year -= 1;
                this.#date.month += (12 - remainingMonths);
            }
            const countDay = this.#getDaysInMonth(this.#date.month, this.#date.year);
            if (this.#date.day > countDay)
                this.#date.day = countDay;
        }
        //--------------------------------------------------------------
        addDays(daysCount) {
            if (!isFinite(daysCount) || daysCount <= 0 || !Number.isInteger(daysCount))
                throw new Error("Некоректна кількість днів");
            this.#date.day += daysCount;
            while (this.#date.day > this.#getDaysInMonth(this.#date.month, this.#date.year)) {
                this.#date.day -= this.#getDaysInMonth(this.#date.month, this.#date.year);
                this.#date.month += 1;
                if (this.#date.month > 12) {
                    this.#date.month = 1;
                    this.#date.year += 1;
                }
            }
        }
        //--------------------------------------------------------------
        subtractDays(daysCount) {
            if (!isFinite(daysCount) || daysCount <= 0 || !Number.isInteger(daysCount))
                throw new Error("Некоректна кількість днів");
            this.#date.day -= daysCount;
            while (this.#date.day < 1) {
                this.#date.month -= 1;
                if (this.#date.month < 1) {
                    this.#date.month = 12;
                    this.#date.year -= 1;
                }
                this.#date.day += this.#getDaysInMonth(this.#date.month, this.#date.year);
            }
        }
        //--------------------------------------------------------------
        toString() {
            return `Дата: ${this.date.day}.${this.date.month}.${this.date.year}`;
        }
    }
    try {
        const date = {
            day: 9,
            month: 12,
            year: 2026
        };
        const tDate = new TDate(date);
        const yearsCount = 3;
        const monthsCount = 5;
        const daysCount = 8;
        tDate.addYears(yearsCount);
        console.log(`${tDate}`);
        tDate.subtractYears(yearsCount);
        console.log(`${tDate}`);
        tDate.addMonths(monthsCount);
        console.log(`${tDate}`);
        tDate.subtractMonths(monthsCount);
        console.log(`${tDate}`);
        tDate.addDays(daysCount);
        console.log(`${tDate}`);
        tDate.subtractDays(daysCount);
        console.log(`${tDate}`);
        console.log(tDate.toString());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'}`);
    }
}
//==========================================================================================================================
// Задача 2. Створити клас Money для роботи з грошовими сумами.
// Сума повинна зберігатися у вигляді доларового еквіваленту.
// Реалізувати методи додавання / вилучення грошової маси, вказуючи необхідну суму у гривнях, та визначення курсу долара, при якому сума у гривнях збільшиться на 100.
// Курс долара зберігати в окремому полі.
if (confirm('Почнемо? Задача № 2')) {
    class Money {
        #dollarExchangeRate;
        #amountInDollarEquivalent;
        constructor(dollarExchangeRate, amountInDollarEquivalent) {
            if (!isFinite(dollarExchangeRate) || dollarExchangeRate <= 0)
                throw new Error("Некоректний курс доллара");
            if (!isFinite(amountInDollarEquivalent) || amountInDollarEquivalent < 0)
                throw new Error("Некоректна сума");
            this.#dollarExchangeRate = dollarExchangeRate;
            this.#amountInDollarEquivalent = amountInDollarEquivalent;
        }
        get dollarExchangeRate() {
            return this.#dollarExchangeRate;
        }
        get amountInDollarEquivalent() {
            return this.#amountInDollarEquivalent;
        }
        addHryvnias(moneyInUAH) {
            if (!isFinite(moneyInUAH) || moneyInUAH <= 0)
                throw new Error("Некоректна сума в гривнях");
            const amountInDollars = moneyInUAH / this.#dollarExchangeRate;
            this.#amountInDollarEquivalent += amountInDollars;
        }
        subtractHryvnias(moneyInUAH) {
            if (!isFinite(moneyInUAH) || moneyInUAH <= 0)
                throw new Error("Некоректна сума в гривнях");
            const amountInDollars = moneyInUAH / this.#dollarExchangeRate;
            if (this.#amountInDollarEquivalent < amountInDollars)
                throw new Error("Недостатньо доларів для зняття");
            this.#amountInDollarEquivalent -= amountInDollars;
        }
        getRateForHryvniaIncrease(increaseInUAH) {
            if (!isFinite(increaseInUAH) || increaseInUAH <= 0)
                throw new Error("Некоректна сума збільшення");
            if (this.#amountInDollarEquivalent === 0)
                throw new Error("Ділення на 0 заборонене");
            let currentUAH = this.#amountInDollarEquivalent * this.#dollarExchangeRate;
            currentUAH += increaseInUAH;
            const newdollarExchangeRate = currentUAH / this.#amountInDollarEquivalent;
            return newdollarExchangeRate;
        }
        toString() {
            return `Курс доллара: ${this.#dollarExchangeRate}; Сума: ${this.#amountInDollarEquivalent.toFixed(2)}`;
        }
    }
    try {
        const dollarExchangeRate = 42;
        const amountInDollarEquivalent = 0;
        const increaseInUAH = 100;
        const uahToAdd = parseFloat(prompt(`Скільки гривень додати?`) ?? '');
        const money = new Money(dollarExchangeRate, amountInDollarEquivalent);
        money.addHryvnias(uahToAdd);
        console.log(`${money}`);
        const uahToWithdraw = parseFloat(prompt(`Скільки гривень зняти?`) ?? '');
        money.subtractHryvnias(uahToWithdraw);
        console.log(`${money}`);
        const newdollarExchangeRate = money.getRateForHryvniaIncrease(increaseInUAH);
        console.log(`Курс, при якому сума збільшиться на ${increaseInUAH} складає ${newdollarExchangeRate.toFixed(2)}`);
        console.log(money.toString());
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'}`);
    }
}
//==========================================================================================================================
// Задача 3. Об’єкт “Фірма” (використати члени - класи)
// поля
// назва фірми;
// дата заснування(рік, місяць)
// послуги(назва послуги, вартість, термін виконання);
// адреси філіалів(країна, місто, вулиця, номер будинку)
// методи
// визначення кількості років існування фірми;
// виведення всіх філіалів фірми у вказаному місті;
// виведення на екран послуг, що можуть бути виконані за вказану суму грошей та вказаний термін часу;
if (confirm('Почнемо? Задача № 3')) {
    class FoundingDate {
        #year;
        #month;
        constructor(year, month) {
            if (year <= 0 || year > new Date().getFullYear())
                throw new Error("Некоректний рік");
            if (month <= 0 || month > 12)
                throw new Error("Некоректний місяць");
            this.#year = year;
            this.#month = month;
        }
        get year() {
            return this.#year;
        }
        get month() {
            return this.#month;
        }
        toString() {
            return `Місяць ${this.#month} : Рік ${this.#year}`;
        }
    }
    class Service {
        #serviceName;
        #cost;
        #deadline;
        constructor(serviceName, cost, deadline) {
            if (!serviceName)
                throw new Error("Некоректна назва послуги");
            if (!isFinite(cost) || cost <= 0)
                throw new Error("Некоректна вартість послуги");
            if (!isFinite(deadline) || deadline <= 0)
                throw new Error("Некоректна кількість днів");
            this.#serviceName = serviceName;
            this.#cost = cost;
            this.#deadline = deadline;
        }
        get serviceName() {
            return this.#serviceName;
        }
        get cost() {
            return this.#cost;
        }
        get deadline() {
            return this.#deadline;
        }
        toString() {
            return `Назва послуги ${this.#serviceName} : Вартість послуги ${this.#cost}: Дедлайн ${this.#deadline} днів`;
        }
    }
    class Branch {
        #country;
        #city;
        #street;
        #houseNumber;
        constructor(country, city, street, houseNumber) {
            if (!country)
                throw new Error("Некоректна назва країни");
            if (!city)
                throw new Error("Некоректна назва міста");
            if (!street)
                throw new Error("Некоректна назва вулиці");
            if (!isFinite(houseNumber) || houseNumber <= 0)
                throw new Error("Некоректний номер будинку");
            this.#country = country;
            this.#city = city;
            this.#street = street;
            this.#houseNumber = houseNumber;
        }
        get country() {
            return this.#country;
        }
        get city() {
            return this.#city;
        }
        get street() {
            return this.#street;
        }
        get houseNumber() {
            return this.#houseNumber;
        }
        toString() {
            return `Країна ${this.#country} : Місто ${this.#city} : Вулиця ${this.#street} : Номер будинку ${this.#houseNumber}`;
        }
    }
    class Firm {
        #companyName;
        #foundingDate;
        #services;
        #branches;
        constructor(companyName, foundingDate, services, branches) {
            if (!companyName)
                throw new Error("Некоректна назва компанії");
            this.#companyName = companyName;
            this.#foundingDate = foundingDate;
            this.#services = [...services];
            this.#branches = [...branches];
        }
        getYearsOfExistence() {
            let yearsOfExistence = new Date().getFullYear() - this.#foundingDate.year;
            if (new Date().getMonth() + 1 < this.#foundingDate.month)
                yearsOfExistence -= 1;
            return yearsOfExistence;
        }
        getBranchesByCity(country, city) {
            if (!country)
                throw new Error("Некоректна назва країни");
            if (!city)
                throw new Error("Некоректна назва міста");
            return this.#branches.filter((branch) => branch.country === country && branch.city === city);
        }
        getAvailableServices(moneyOfClient, deadlineOfClient) {
            if (!isFinite(moneyOfClient) || moneyOfClient <= 0)
                throw new Error("Некоректна кількість грошей");
            if (!isFinite(deadlineOfClient) || deadlineOfClient <= 0)
                throw new Error("Некоректна кількість днів");
            return this.#services.filter((service) => service.cost <= moneyOfClient && service.deadline <= deadlineOfClient);
        }
        toString() {
            return `Фірма ${this.#companyName}, дата заснування: ${this.#foundingDate}, доступні послуги: ${this.#services.join('; ')} і адреси філіалів: ${this.#branches.join('; ')}`;
        }
    }
    try {
        const companyName = 'New World';
        const foundingDate = new FoundingDate(2015, 5);
        const services = [
            new Service('ДИЗАЙН', 20000, 14),
            new Service('РОЗРОБКА', 50000, 30)
        ];
        const branches = [
            new Branch('УКРАЇНА', 'КИЇВ', 'ШЕВЧЕНКА', 2),
            new Branch('УКРАЇНА', 'КРИВИЙ РІГ', 'СВОБОДИ', 85)
        ];
        const firm = new Firm(companyName, foundingDate, services, branches);
        console.log(`${firm.toString()}`);
        const yearsOfExistence = firm.getYearsOfExistence();
        console.log(`Фірма існує ${yearsOfExistence} років`);
        const country = prompt('Введіть країну')?.toUpperCase() ?? '';
        const city = prompt('Введіть місто')?.toUpperCase() ?? '';
        const branchesByCity = firm.getBranchesByCity(country, city);
        if (!branchesByCity.length)
            console.log(`В даному місті немає філіалів`);
        else
            console.log(`${branchesByCity}`);
        const moneyOfClient = parseFloat(prompt('Введіть на який бюджет розраховано') ?? '');
        const deadlineOfClient = parseInt(prompt('Введіть термін виконання') ?? '');
        const availableServices = firm.getAvailableServices(moneyOfClient, deadlineOfClient);
        if (!availableServices.length)
            console.log(`Немає послуг за цим бюджетом і терміном`);
        else
            console.log(`${availableServices}`);
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
// Задача 4. Створити клас Bankomat, який моделює роботу банкомата.
// Клас повинен містити поля для зберігання кількості купюр кожного із номіналів від 5 до 200 гривень.
// Реалізувати методи знаходження максимальної та мінімальної сум, які може видати банкомат, та метод зняття деякої суми.
if (confirm('Почнемо? Задача № 4')) {
    class Bankomat {
        #banknotes;
        #allowedDenominations = [5, 10, 20, 50, 100, 200];
        constructor(banknotes) {
            for (const banknote of banknotes) {
                if (!this.#allowedDenominations.includes(banknote.banknoteDenomination))
                    throw new Error("Некоректний номінал");
                if (!isFinite(banknote.numberOfBanknotes) || banknote.numberOfBanknotes < 0 || !Number.isInteger(banknote.numberOfBanknotes))
                    throw new Error("Некоректна кількість");
            }
            this.#banknotes = JSON.parse(JSON.stringify(banknotes));
        }
        get banknotes() {
            return JSON.parse(JSON.stringify(this.#banknotes));
        }
        get allowedDenominations() {
            return [...this.#allowedDenominations];
        }
        getMaximumAmount() {
            return this.#banknotes.reduce((prevSum, banknote) => prevSum += banknote.banknoteDenomination * banknote.numberOfBanknotes, 0);
        }
        getMinimumDenomination() {
            const minDenomination = this.#banknotes.reduce((minDenomination, banknote) => banknote.numberOfBanknotes > 0 && banknote.banknoteDenomination < minDenomination ? minDenomination = banknote.banknoteDenomination : minDenomination, Infinity);
            if (minDenomination === Infinity)
                throw new Error("Банкомат порожній");
            return minDenomination;
        }
        withdrawalOfAmount(withdrawalAmount) {
            if (!isFinite(withdrawalAmount) || withdrawalAmount <= 0 || !Number.isInteger(withdrawalAmount))
                throw new Error("Некоректна сума для зняття");
            if (withdrawalAmount > this.getMaximumAmount())
                throw new Error("Недостатньо коштів у банкоматі");
            const sortedBanknotes = [...this.#banknotes].sort((den1, den2) => den2.banknoteDenomination - den1.banknoteDenomination);
            let remainingAmount = withdrawalAmount;
            for (const banknote of sortedBanknotes) {
                const banknotesToTake = Math.min(Math.floor(remainingAmount / banknote.banknoteDenomination), banknote.numberOfBanknotes);
                remainingAmount -= banknotesToTake * banknote.banknoteDenomination;
            }
            if (remainingAmount !== 0)
                throw new Error("Банкомат не може видати таку суму наявними купюрами");
            remainingAmount = withdrawalAmount;
            for (const banknote of sortedBanknotes) {
                const banknotesToTake = Math.min(Math.floor(remainingAmount / banknote.banknoteDenomination), banknote.numberOfBanknotes);
                remainingAmount -= banknotesToTake * banknote.banknoteDenomination;
                banknote.numberOfBanknotes -= banknotesToTake;
            }
        }
        toString() {
            const banknotesList = this.#banknotes.map((banknote) => `banknoteDenomination : ${banknote.banknoteDenomination}, numberOfBanknotes:${banknote.numberOfBanknotes}`);
            return `Купюри ${banknotesList.join("; ")}. Загальна сума коштів в банкоматі ${this.getMaximumAmount()}`;
        }
    }
    try {
        const banknotes = [
            {
                banknoteDenomination: 200,
                numberOfBanknotes: 100
            },
            {
                banknoteDenomination: 100,
                numberOfBanknotes: 300
            },
            {
                banknoteDenomination: 50,
                numberOfBanknotes: 500
            },
            {
                banknoteDenomination: 20,
                numberOfBanknotes: 1000
            },
            {
                banknoteDenomination: 10,
                numberOfBanknotes: 5000
            },
            {
                banknoteDenomination: 5,
                numberOfBanknotes: 10000
            }
        ];
        const bankomat = new Bankomat(banknotes);
        const maximumAmount = bankomat.getMaximumAmount();
        console.log(`Максимальна сума в банкоматі: ${maximumAmount}`);
        const minimumDenomination = bankomat.getMinimumDenomination();
        console.log(`Мінімальна сума в банкоматі: ${minimumDenomination}`);
        const withdrawalMoney = 380;
        bankomat.withdrawalOfAmount(withdrawalMoney);
        console.log(`Знято коштів: ${withdrawalMoney}`);
        console.log(`${bankomat.toString()}`);
    }
    catch (error) {
        console.log(`${error?.message ?? 'Помилка'} `);
    }
}
//==========================================================================================================================
