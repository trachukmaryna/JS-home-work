"use strict";
//==========================================================================================================================================================
// Задача 1. 
// Дано 10 рядків тексту «Hello!» у окремих div. 
// При кліку на якийсь із них усі наступні повинні бути зафарбовані у червоний колір.
window.addEventListener('load', () => {
    class HelloList {
        #sectionId;
        #countDiv;
        #helloDivs = [];
        constructor(sectionId, countDiv) {
            if (!sectionId)
                throw new Error("Не зазначений id секції");
            if (!isFinite(countDiv) || countDiv <= 0)
                throw new Error("Некоректна кількість елементів");
            this.#sectionId = sectionId;
            this.#countDiv = countDiv;
        }
        get sectionId() {
            return this.#sectionId;
        }
        get countDiv() {
            return this.#countDiv;
        }
        get helloDivs() {
            return this.#helloDivs;
        }
        creatingMarkup() {
            const container = document.getElementById(this.#sectionId);
            for (let i = 0; i < this.countDiv; i++) {
                const div = document.createElement('div');
                div.innerText = 'Hello!';
                this.#helloDivs.push(div);
                container.append(div);
            }
            container.addEventListener("click", event => {
                this.selectDiv(event);
            });
        }
        paintNextDivs(div) {
            let next = div.nextElementSibling;
            while (next) {
                next.style.color = 'red';
                next = next.nextElementSibling;
            }
        }
        selectDiv(event) {
            const targetEvent = event.target;
            if (targetEvent.tagName === 'DIV') {
                this.paintNextDivs(event.target);
            }
        }
    }
    const countDiv = 10;
    const helloList = new HelloList('hello-list', countDiv);
    helloList.creatingMarkup();
});
//==========================================================================================================================================================
// Задача № 2.
// Дано 5 елементів input.
// При введенні значення у якийсь із них необхідно автоматично заповнювати інші
// (усі попередні у спадному порядку(кожен попередній має значення на 1 менше за наступний),
// усі наступні на 1 більше (кожен наступне на 1 більше за попереднього)
window.addEventListener('load', () => {
    class LinkedInputs {
        #sectionId;
        #countInputs;
        #inputs = [];
        constructor(sectionId, countInputs) {
            if (!sectionId)
                throw new Error("Не зазначений id секції");
            if (!isFinite(countInputs) || countInputs <= 0)
                throw new Error("Некоректна кількість інпутів");
            this.#sectionId = sectionId;
            this.#countInputs = countInputs;
        }
        get sectionId() {
            return this.#sectionId;
        }
        get countInputs() {
            return this.#countInputs;
        }
        get inputs() {
            return this.#inputs;
        }
        createMarkup() {
            const container = document.getElementById(this.#sectionId);
            for (let i = 0; i < this.countInputs; i++) {
                const label = document.createElement('label');
                const input = document.createElement('input');
                label.innerText = `Value ${i + 1}`;
                input.type = 'number';
                label.append(input);
                this.#inputs.push(input);
                container.append(label);
            }
            container.addEventListener("input", event => {
                this.selectInput(event);
            });
        }
        selectInput(event) {
            const targetInput = event.target;
            if (targetInput.tagName === 'INPUT') {
                const changedIndex = this.#inputs.indexOf(targetInput);
                const inputValue = Number(targetInput.value);
                for (let i = 0; i < this.#inputs.length; i++) {
                    this.#inputs[i].value = String(inputValue + (i - changedIndex));
                }
            }
        }
    }
    const countInputs = 5;
    const linkedInputs = new LinkedInputs('linked-inputs', countInputs);
    linkedInputs.createMarkup();
});
//==========================================================================================================================================================
//Задача 3.
// Дано 5 випадковим чином згенерованих нумерованих списків з рандомними числами
// (кількість елементів у списку випадкова від 1 до 10, елементи випадкові – від 1 до 100).
// При натисненні на кнопку нумеровані списки з парною кількістю елементів зафарбувати у зелений колір, інші у червоний.
window.addEventListener('load', () => {
    class NumberedList {
        #countLists;
        #idContainer;
        #idButton;
        #listArray = [];
        constructor(countLists, idContainer, idButton) {
            if (!idContainer)
                throw new Error("Не зазначений id контейнера");
            if (!idButton)
                throw new Error("Не зазначений id кнопки");
            if (!isFinite(countLists) || countLists <= 0)
                throw new Error("Некоректна кількість списків");
            this.#countLists = countLists;
            this.#idContainer = idContainer;
            this.#idButton = idButton;
        }
        get countLists() {
            return this.#countLists;
        }
        get idContainer() {
            return this.#idContainer;
        }
        get idButton() {
            return this.#idButton;
        }
        get listArray() {
            return this.#listArray;
        }
        static randomNumber(minNumber, maxNumber) {
            return Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber);
        }
        creationMarkup() {
            const container = document.getElementById(this.#idContainer);
            for (let i = 0; i < this.#countLists; i++) {
                const min = 1;
                const max = 10;
                const listLength = NumberedList.randomNumber(min, max);
                const ol = document.createElement('ol');
                container.append(ol);
                for (let j = 0; j < listLength; j++) {
                    const min = 1;
                    const max = 100;
                    const randomValue = NumberedList.randomNumber(min, max);
                    const li = document.createElement('li');
                    li.innerText = String(randomValue);
                    ol.append(li);
                }
                this.#listArray.push(ol);
            }
            const button = document.getElementById(this.#idButton);
            button.addEventListener("click", event => {
                this.dyeing();
            });
        }
        dyeing() {
            for (const ol of this.#listArray) {
                const countLi = ol.children.length;
                if (countLi % 2 === 0)
                    ol.style.backgroundColor = 'green';
                else
                    ol.style.backgroundColor = 'red';
            }
        }
    }
    const countLists = 5;
    const idContainer = 'numbered-list';
    const idButton = 'numbered-list-button';
    const numberedList = new NumberedList(countLists, idContainer, idButton);
    numberedList.creationMarkup();
});
//==========================================================================================================================================================
//Задача 4.
// Дано 3 таблиці розмірності 3*3 з випадковими числами.
// Якщо відбувається клік на якійсь із клітинок, то до відповідної таблиці додається червона рамка
// (спробуйте додати можливість відображення кількості кліків біля назви таблиці з використанням відповідно доданого для цього атрибута).
window.addEventListener('load', () => {
    class ClickableTable {
        #rows;
        #columns;
        #nameTable;
        #countClick = 0;
        #table;
        #span;
        constructor(rows, columns, nameTable) {
            if (!isFinite(rows) || rows <= 0)
                throw new Error("Некоректна кількість рядків");
            if (!isFinite(columns) || columns <= 0)
                throw new Error("Некоректна кількість стовпців");
            if (!nameTable)
                throw new Error("Не заповнене ім'я таблиці");
            this.#rows = rows;
            this.#columns = columns;
            this.#nameTable = nameTable;
        }
        get rows() {
            return this.#rows;
        }
        get columns() {
            return this.#columns;
        }
        get nameTable() {
            return this.#nameTable;
        }
        get countClick() {
            return this.#countClick;
        }
        static randomNumber(minNumber, maxNumber) {
            return Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber);
        }
        creationMarkup() {
            const wrapper = document.createElement('div');
            const name = document.createElement('h2');
            name.innerText = `Назва таблиці: ${this.#nameTable}, `;
            wrapper.append(name);
            const count = document.createElement('span');
            this.#span = count;
            count.innerText = `Кількість кліків по таблиці: ${this.#countClick}`;
            name.append(count);
            const table = document.createElement('table');
            this.#table = table;
            wrapper.append(table);
            for (let row = 0; row < this.#rows; row++) {
                const tr = document.createElement('tr');
                table.append(tr);
                for (let col = 0; col < this.#columns; col++) {
                    const td = document.createElement('td');
                    const min = 1;
                    const max = 10;
                    const randomNumber = ClickableTable.randomNumber(min, max);
                    td.innerText = String(randomNumber);
                    tr.append(td);
                }
            }
            table.addEventListener("click", event => {
                this.handleTableClick();
            });
            return wrapper;
        }
        handleTableClick() {
            this.#countClick++;
            this.#table.dataset.clicks = String(this.#countClick);
            this.#table.style.outline = '3px solid red';
            this.#span.innerText = `Кількість кліків по таблиці: ${this.#table.dataset.clicks}`;
        }
    }
    class Tables {
        #tableArray = [];
        #countTables;
        #idContainer;
        constructor(countTables, idContainer) {
            if (!isFinite(countTables) || countTables <= 0)
                throw new Error("Некоректна кількість таблиць");
            if (!idContainer)
                throw new Error("Невказаний id контейнеру");
            this.#countTables = countTables;
            this.#idContainer = idContainer;
        }
        get tableArray() {
            return this.#tableArray;
        }
        get countTables() {
            return this.#countTables;
        }
        get idContainer() {
            return this.#idContainer;
        }
        createTables() {
            const container = document.getElementById(this.#idContainer);
            for (let i = 0; i < this.#countTables; i++) {
                const table = new ClickableTable(3, 3, String(i + 1));
                this.#tableArray.push(table);
                container.append(table.creationMarkup());
            }
        }
    }
    const countTables = 3;
    const idContainer = 'tables';
    const tables = new Tables(countTables, idContainer);
    tables.createTables();
});
//==========================================================================================================================================================
//Задача 5.
// Відображаємо картки товарів, які користувач може вибирати.
// Вибраний товар має зелену рамку (при кліку робити toogle з класом вибраного елемента)
window.addEventListener('load', () => {
    let Label;
    (function (Label) {
        Label["TopSellers"] = "\u0422\u041E\u041F \u041F\u0420\u041E\u0414\u0410\u0416\u0406\u0412";
        Label["Sale"] = "\u0410\u041A\u0426\u0406\u042F";
    })(Label || (Label = {}));
    class Product {
        #image;
        #name;
        #price;
        #label;
        #wrapper;
        constructor(image, name, price, label) {
            if (!image)
                throw new Error("Не вказаний шлях до картинки");
            if (!name)
                throw new Error("Не вказана назва товару");
            if (!isFinite(price) || price <= 0)
                throw new Error("Некоректна ціна товару");
            this.#image = image;
            this.#name = name;
            this.#price = price;
            this.#label = label;
        }
        get image() {
            return this.#image;
        }
        get name() {
            return this.#name;
        }
        get price() {
            return this.#price;
        }
        get label() {
            return this.#label;
        }
        cardCreation() {
            const wrapper = document.createElement('div');
            wrapper.classList.add('products__item');
            this.#wrapper = wrapper;
            const label = document.createElement('span');
            label.innerText = this.#label;
            if (this.#label === Label.Sale)
                label.classList.add('products__label--sale');
            wrapper.append(label);
            const image = document.createElement('img');
            image.src = this.#image;
            image.alt = this.#name;
            wrapper.append(image);
            const name = document.createElement('h3');
            name.innerText = this.#name;
            wrapper.append(name);
            const price = document.createElement('div');
            price.innerText = String(this.#price);
            wrapper.append(price);
            wrapper.addEventListener("click", event => {
                this.handleProductClick();
            });
            return wrapper;
        }
        handleProductClick() {
            this.#wrapper.classList.toggle('products__item--selected');
        }
    }
    class Shop {
        #products = [];
        #idContainer;
        constructor(idContainer, products) {
            if (!idContainer)
                throw new Error("Не вказаний id контейнера");
            this.#idContainer = idContainer;
            this.#products = products;
        }
        get idContainer() {
            return this.#idContainer;
        }
        get products() {
            return this.#products;
        }
        createdProducts() {
            const container = document.getElementById(this.#idContainer);
            for (const product of this.#products) {
                container.append(product.cardCreation());
            }
        }
    }
    const product1 = new Product('/img/365121416.webp', 'Ноутбук ASUS Vivobook S16 M3607KA-SH127', 42999, Label.TopSellers);
    const product2 = new Product('/img/569656238.webp', 'Ноутбук Acer Aspire Go 15 AG15-72P-51SC', 36999, Label.Sale);
    const product3 = new Product('/img/643348757.webp', 'Ноутбук Lenovo IdeaPad Slim 3 15AMN8', 33999, Label.TopSellers);
    const product4 = new Product('/img/664015339.webp', 'Ноутбук Lenovo IdeaPad Slim 3 15AMN8', 7345, Label.TopSellers);
    const shop = new Shop('products-items', [product1, product2, product3, product4]);
    shop.createdProducts();
});
//==========================================================================================================================================================
// Задача 6.
// Дано список спортсменів.
// Потрібно сформувати список тих, які будуть брати участь у змаганні.
// При цьому є два стовпці. В одному відображені всі спортсмени, в іншому – список тих, хто був вибраний.
// При натисканні на зелену стрілку спортсмен переміщається у список для змагань.
// При натисканні на червону стрілку спортсмен переміщається у загальний список.
window.addEventListener('load', () => {
    class Athlet {
        #nameAthlet;
        #select = false;
        #li;
        #arrow;
        constructor(nameAthlet) {
            if (!nameAthlet)
                throw new Error("Не вказане ім'я спортсмена");
            this.#nameAthlet = nameAthlet;
        }
        get nameAthlet() {
            return this.#nameAthlet;
        }
        get select() {
            return this.#select;
        }
        get li() {
            return this.#li;
        }
        get arrow() {
            return this.#arrow;
        }
        creationElement() {
            const li = document.createElement('li');
            this.#li = li;
            li.innerText = this.#nameAthlet;
            const arrow = document.createElement('button');
            this.#arrow = arrow;
            arrow.innerText = '→';
            arrow.style.color = 'green';
            li.append(arrow);
            return li;
        }
        switching() {
            this.#select = !this.#select;
            if (this.#select) {
                this.#arrow.innerText = '←';
                this.#arrow.style.color = 'red';
            }
            else {
                this.#arrow.innerText = '→';
                this.#arrow.style.color = 'green';
            }
        }
    }
    class Athlets {
        #athletes = [];
        #idContainer;
        #generalList;
        #favoritesList;
        constructor(athletes, idContainer) {
            if (!idContainer)
                throw new Error("Не вказаний id контейнера");
            this.#idContainer = idContainer;
            this.#athletes = athletes;
        }
        get athletes() {
            return this.#athletes;
        }
        get idContainer() {
            return this.#idContainer;
        }
        get generalList() {
            return this.#generalList;
        }
        get favoritesList() {
            return this.#favoritesList;
        }
        creationMarkup() {
            const container = document.getElementById(this.#idContainer);
            const firstWrapper = document.createElement('div');
            const secondWrapper = document.createElement('div');
            const firstTitle = document.createElement('h3');
            firstTitle.innerText = 'Загальний список';
            const secondTitle = document.createElement('h3');
            secondTitle.innerText = 'Список обраних для змагання';
            const firstList = document.createElement('ul');
            this.#generalList = firstList;
            const secondList = document.createElement('ul');
            this.#favoritesList = secondList;
            firstWrapper.append(firstTitle, firstList);
            secondWrapper.append(secondTitle, secondList);
            container.append(firstWrapper);
            container.append(secondWrapper);
            for (const athlet of this.#athletes) {
                firstList.append(athlet.creationElement());
                athlet.arrow.onclick = () => this.moving(athlet);
            }
        }
        moving(athlet) {
            athlet.switching();
            if (athlet.select) {
                this.#favoritesList.append(athlet.li);
            }
            else
                this.#generalList.append(athlet.li);
        }
    }
    const athlet1 = new Athlet('Athlet-1');
    const athlet2 = new Athlet('Athlet-2');
    const athlet3 = new Athlet('Athlet-3');
    const athlet4 = new Athlet('Athlet-4');
    const athlet5 = new Athlet('Athlet-5');
    const athlets = new Athlets([athlet1, athlet2, athlet3, athlet4, athlet5], 'athletes-container');
    athlets.creationMarkup();
});
//==========================================================================================================================================================
// Задача 7.
// Відобразити падаючий сніг.
// Сніжинка з’являється у верхній частині екрану(top = 0) і з випадковою швидкістю рухається вниз(у setInterval викликати метод, у якому додавати крок до top).
// Як тільки сніжинка досягає нижньої частини екрану(top > maxTop) вона знову повинна з’явитись у верхній частині екрану(top = 0).
window.addEventListener('load', () => {
    class Snowflake {
        #top = 0;
        #left;
        #maxTop;
        #speed;
        #snowflake;
        constructor(left, maxTop, speed, startTop) {
            if (!isFinite(left) || left < 0)
                throw new Error("Некоректне значення лівої позиції");
            if (!isFinite(maxTop) || maxTop <= 0)
                throw new Error("Некоректне значення максимальної висоти");
            if (!isFinite(speed) || speed <= 0)
                throw new Error("Некоректне значення швидкості");
            if (!isFinite(startTop))
                throw new Error("Некоректна початкова висота");
            this.#left = left;
            this.#maxTop = maxTop;
            this.#speed = speed;
            this.#top = startTop;
        }
        get top() {
            return this.#top;
        }
        get left() {
            return this.#left;
        }
        get maxTop() {
            return this.#maxTop;
        }
        get speed() {
            return this.#speed;
        }
        creationElement() {
            const snowflake = document.createElement('span');
            snowflake.innerText = '❄';
            snowflake.classList.add('snow__flake');
            snowflake.style.top = `${this.#top}px`;
            snowflake.style.left = `${this.#left}px`;
            snowflake.style.fontSize = `${Math.floor(Math.random() * 13) + 10}px`;
            this.#snowflake = snowflake;
            return snowflake;
        }
        fallBackOneStep() {
            this.#top += this.#speed;
            if (this.#top > this.#maxTop)
                this.#top = 0;
            this.#snowflake.style.top = `${this.#top}px`;
        }
    }
    class Snowfall {
        #idContainer;
        #countSnowflakes;
        #snowflakes = [];
        constructor(idContainer, countSnowflakes) {
            if (!idContainer)
                throw new Error("Не вказаний id контейнера");
            if (!isFinite(countSnowflakes) || countSnowflakes <= 0)
                throw new Error("Некоректна кількість сніжинок");
            this.#idContainer = idContainer;
            this.#countSnowflakes = countSnowflakes;
        }
        get idContainer() {
            return this.#idContainer;
        }
        get countSnowflakes() {
            return this.#countSnowflakes;
        }
        get snowflakes() {
            return this.#snowflakes;
        }
        static randomNumber(minNumber, maxNumber) {
            return Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber);
        }
        creatingSnowflakes() {
            const container = document.getElementById(this.#idContainer);
            const width = container.clientWidth;
            const height = container.clientHeight;
            for (let i = 0; i < this.#countSnowflakes; i++) {
                const left = Snowfall.randomNumber(0, width);
                const speed = Math.random() * 2 + 1;
                const startTop = -Snowfall.randomNumber(0, height);
                const snowflake = new Snowflake(left, height, speed, startTop);
                this.#snowflakes.push(snowflake);
                container.append(snowflake.creationElement());
            }
        }
        launching() {
            setInterval(() => {
                for (const snowflake of this.#snowflakes) {
                    snowflake.fallBackOneStep();
                }
            }, 30);
        }
    }
    const snowfall = new Snowfall('snow-container', 50);
    snowfall.creatingSnowflakes();
    snowfall.launching();
});
//==========================================================================================================================================================
