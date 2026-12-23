//==========================================================================================================================================================
// Задача 1. 
// Дано 10 рядків тексту «Hello!» у окремих div. 
// При кліку на якийсь із них усі наступні повинні бути зафарбовані у червоний колір.
window.addEventListener('load', () => {
	class HelloList {
		#sectionId: string
		#countDiv: number
		#helloDivs: HTMLDivElement[] = []
		constructor(sectionId: string, countDiv: number) {
			if (!sectionId) throw new Error("Не зазначений id секції")
			if (!isFinite(countDiv) || countDiv <= 0) throw new Error("Некоректна кількість елементів")
			this.#sectionId = sectionId
			this.#countDiv = countDiv
		}
		get sectionId(): string {
			return this.#sectionId
		}
		get countDiv(): number {
			return this.#countDiv
		}
		get helloDivs(): HTMLDivElement[] {
			return this.#helloDivs
		}
		creatingMarkup(): void {
			const container = document.getElementById(this.#sectionId) as HTMLElement
			for (let i = 0; i < this.countDiv; i++) {
				const div: HTMLDivElement = document.createElement('div')
				div.innerText = 'Hello!'
				this.#helloDivs.push(div)
				container.append(div)
			}
			container.addEventListener("click", event => {
				this.selectDiv(event)
			})
		}
		paintNextDivs(div: HTMLDivElement): void {
			let next = div.nextElementSibling as HTMLElement | null
			while (next) {
				next.style.color = 'red'
				next = next.nextElementSibling as HTMLElement | null
			}
		}
		selectDiv(event: MouseEvent): void {
			const targetEvent = event.target as HTMLElement
			if (targetEvent.tagName === 'DIV') {
				this.paintNextDivs(event.target as HTMLDivElement)
			}
		}
	}
	const countDiv: number = 10
	const helloList: HelloList = new HelloList('hello-list', countDiv)
	helloList.creatingMarkup()
})
//==========================================================================================================================================================
// Задача № 2.
// Дано 5 елементів input.
// При введенні значення у якийсь із них необхідно автоматично заповнювати інші
// (усі попередні у спадному порядку(кожен попередній має значення на 1 менше за наступний),
// усі наступні на 1 більше (кожен наступне на 1 більше за попереднього)
window.addEventListener('load', () => {
	class LinkedInputs {
		#sectionId: string
		#countInputs: number
		#inputs: HTMLInputElement[] = []
		constructor(sectionId: string, countInputs: number) {
			if (!sectionId) throw new Error("Не зазначений id секції")
			if (!isFinite(countInputs) || countInputs <= 0) throw new Error("Некоректна кількість інпутів")
			this.#sectionId = sectionId
			this.#countInputs = countInputs
		}
		get sectionId(): string {
			return this.#sectionId
		}
		get countInputs(): number {
			return this.#countInputs
		}
		get inputs(): HTMLInputElement[] {
			return this.#inputs
		}
		createMarkup(): void {
			const container: HTMLElement = document.getElementById(this.#sectionId) as HTMLElement
			for (let i = 0; i < this.countInputs; i++) {
				const label: HTMLLabelElement = document.createElement('label')
				const input: HTMLInputElement = document.createElement('input')
				label.innerText = `Value ${i + 1}`
				input.type = 'number'
				label.append(input)
				this.#inputs.push(input)
				container.append(label)
			}
			container.addEventListener("input", event => {
				this.selectInput(event)
			})
		}
		selectInput(event: Event): void {
			const targetInput = event.target as HTMLInputElement
			if (targetInput.tagName === 'INPUT') {
				const changedIndex = this.#inputs.indexOf(targetInput)
				const inputValue = Number(targetInput.value)
				for (let i = 0; i < this.#inputs.length; i++) {
					this.#inputs[i].value = String(inputValue + (i - changedIndex))
				}
			}
		}
	}

	const countInputs: number = 5
	const linkedInputs = new LinkedInputs('linked-inputs', countInputs)
	linkedInputs.createMarkup()
})
//==========================================================================================================================================================
//Задача 3.
// Дано 5 випадковим чином згенерованих нумерованих списків з рандомними числами
// (кількість елементів у списку випадкова від 1 до 10, елементи випадкові – від 1 до 100).
// При натисненні на кнопку нумеровані списки з парною кількістю елементів зафарбувати у зелений колір, інші у червоний.
window.addEventListener('load', () => {
	class NumberedList {
		#countLists: number
		#idContainer: string
		#idButton: string
		#listArray: HTMLOListElement[] = []
		constructor(countLists: number, idContainer: string, idButton: string) {
			if (!idContainer) throw new Error("Не зазначений id контейнера")
			if (!idButton) throw new Error("Не зазначений id кнопки")
			if (!isFinite(countLists) || countLists <= 0) throw new Error("Некоректна кількість списків")
			this.#countLists = countLists
			this.#idContainer = idContainer
			this.#idButton = idButton
		}
		get countLists(): number {
			return this.#countLists
		}
		get idContainer(): string {
			return this.#idContainer
		}
		get idButton(): string {
			return this.#idButton
		}
		get listArray(): HTMLOListElement[] {
			return this.#listArray
		}
		static randomNumber(minNumber: number, maxNumber: number): number {
			return Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber)
		}
		creationMarkup(): void {
			const container: HTMLElement = document.getElementById(this.#idContainer) as HTMLElement
			for (let i = 0; i < this.#countLists; i++) {
				const min: number = 1
				const max: number = 10
				const listLength: number = NumberedList.randomNumber(min, max)
				const ol: HTMLOListElement = document.createElement('ol')
				container.append(ol)
				for (let j = 0; j < listLength; j++) {
					const min: number = 1
					const max: number = 100
					const randomValue: number = NumberedList.randomNumber(min, max)
					const li: HTMLLIElement = document.createElement('li')
					li.innerText = String(randomValue)
					ol.append(li)
				}
				this.#listArray.push(ol)
			}
			const button: HTMLElement = document.getElementById(this.#idButton) as HTMLElement
			button.addEventListener("click", event => {
				this.dyeing()
			})
		}
		dyeing(): void {
			for (const ol of this.#listArray) {
				const countLi: number = ol.children.length
				if (countLi % 2 === 0) ol.style.backgroundColor = 'green'
				else ol.style.backgroundColor = 'red'
			}
		}
	}
	const countLists: number = 5
	const idContainer: string = 'numbered-list'
	const idButton: string = 'numbered-list-button'
	const numberedList: NumberedList = new NumberedList(countLists, idContainer, idButton)
	numberedList.creationMarkup()
})
//==========================================================================================================================================================
//Задача 4.
// Дано 3 таблиці розмірності 3*3 з випадковими числами.
// Якщо відбувається клік на якійсь із клітинок, то до відповідної таблиці додається червона рамка
// (спробуйте додати можливість відображення кількості кліків біля назви таблиці з використанням відповідно доданого для цього атрибута).
window.addEventListener('load', () => {
	class ClickableTable {
		#rows: number
		#columns: number
		#nameTable: string
		#countClick: number = 0
		#table!: HTMLTableElement
		#span!: HTMLSpanElement
		constructor(rows: number, columns: number, nameTable: string) {
			if (!isFinite(rows) || rows <= 0) throw new Error("Некоректна кількість рядків")
			if (!isFinite(columns) || columns <= 0) throw new Error("Некоректна кількість стовпців")
			if (!nameTable) throw new Error("Не заповнене ім'я таблиці")
			this.#rows = rows
			this.#columns = columns
			this.#nameTable = nameTable
		}
		get rows(): number {
			return this.#rows
		}
		get columns(): number {
			return this.#columns
		}
		get nameTable(): string {
			return this.#nameTable
		}
		get countClick(): number {
			return this.#countClick
		}
		static randomNumber(minNumber: number, maxNumber: number): number {
			return Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber)
		}
		creationMarkup(): HTMLDivElement {
			const wrapper: HTMLDivElement = document.createElement('div')
			const name: HTMLHeadingElement = document.createElement('h2')
			name.innerText = `Назва таблиці: ${this.#nameTable}, `
			wrapper.append(name)
			const count: HTMLSpanElement = document.createElement('span')
			this.#span = count
			count.innerText = `Кількість кліків по таблиці: ${this.#countClick}`
			name.append(count)
			const table: HTMLTableElement = document.createElement('table')
			this.#table = table
			wrapper.append(table)
			for (let row = 0; row < this.#rows; row++) {
				const tr: HTMLTableRowElement = document.createElement('tr')
				table.append(tr)
				for (let col = 0; col < this.#columns; col++) {
					const td: HTMLTableCellElement = document.createElement('td')
					const min: number = 1
					const max: number = 10
					const randomNumber: number = ClickableTable.randomNumber(min, max)
					td.innerText = String(randomNumber)
					tr.append(td)
				}
			}
			table.addEventListener("click", event => {
				this.handleTableClick()
			})
			return wrapper
		}
		handleTableClick(): void {
			this.#countClick++
			this.#table.dataset.clicks = String(this.#countClick)
			this.#table.style.outline = '3px solid red'
			this.#span.innerText = `Кількість кліків по таблиці: ${this.#table.dataset.clicks}`
		}
	}

	class Tables {
		#tableArray: ClickableTable[] = []
		#countTables: number
		#idContainer: string
		constructor(countTables: number, idContainer: string) {
			if (!isFinite(countTables) || countTables <= 0) throw new Error("Некоректна кількість таблиць")
			if (!idContainer) throw new Error("Невказаний id контейнеру")
			this.#countTables = countTables
			this.#idContainer = idContainer
		}
		get tableArray(): ClickableTable[] {
			return this.#tableArray
		}
		get countTables(): number {
			return this.#countTables
		}
		get idContainer(): string {
			return this.#idContainer
		}
		createTables(): void {
			const container: HTMLElement = document.getElementById(this.#idContainer) as HTMLElement
			for (let i = 0; i < this.#countTables; i++) {
				const table: ClickableTable = new ClickableTable(3, 3, String(i + 1))
				this.#tableArray.push(table)
				container.append(table.creationMarkup())
			}
		}
	}
	const countTables = 3
	const idContainer = 'tables'
	const tables = new Tables(countTables, idContainer)
	tables.createTables()
})
//==========================================================================================================================================================
//Задача 5.
// Відображаємо картки товарів, які користувач може вибирати.
// Вибраний товар має зелену рамку (при кліку робити toogle з класом вибраного елемента)
window.addEventListener('load', () => {
	enum Label {
		TopSellers = 'ТОП ПРОДАЖІВ',
		Sale = 'АКЦІЯ'
	}
	class Product {
		#image: string
		#name: string
		#price: number
		#label: Label
		#wrapper!: HTMLDivElement
		constructor(image: string, name: string, price: number, label: Label) {
			if (!image) throw new Error("Не вказаний шлях до картинки")
			if (!name) throw new Error("Не вказана назва товару")
			if (!isFinite(price) || price <= 0) throw new Error("Некоректна ціна товару")
			this.#image = image
			this.#name = name
			this.#price = price
			this.#label = label
		}
		get image(): string {
			return this.#image
		}
		get name(): string {
			return this.#name
		}
		get price(): number {
			return this.#price
		}
		get label(): Label {
			return this.#label
		}
		cardCreation(): HTMLDivElement {
			const wrapper: HTMLDivElement = document.createElement('div')
			wrapper.classList.add('products__item')
			this.#wrapper = wrapper
			const label: HTMLSpanElement = document.createElement('span')
			label.innerText = this.#label
			if (this.#label === Label.Sale) label.classList.add('products__label--sale')
			wrapper.append(label)
			const image: HTMLImageElement = document.createElement('img')
			image.src = this.#image
			image.alt = this.#name
			wrapper.append(image)
			const name: HTMLHeadingElement = document.createElement('h3')
			name.innerText = this.#name
			wrapper.append(name)
			const price = document.createElement('div')
			price.innerText = String(this.#price)
			wrapper.append(price)
			wrapper.addEventListener("click", event => {
				this.handleProductClick()
			})
			return wrapper
		}
		handleProductClick(): void {
			this.#wrapper.classList.toggle('products__item--selected')
		}
	}
	class Shop {
		#products: Product[] = []
		#idContainer: string
		constructor(idContainer: string, products: Product[]) {
			if (!idContainer) throw new Error("Не вказаний id контейнера")
			this.#idContainer = idContainer
			this.#products = products
		}
		get idContainer(): string {
			return this.#idContainer
		}
		get products(): Product[] {
			return this.#products
		}
		createdProducts(): void {
			const container: HTMLElement = document.getElementById(this.#idContainer) as HTMLElement
			for (const product of this.#products) {
				container.append(product.cardCreation())
			}
		}
	}

	const product1: Product = new Product('/img/365121416.webp', 'Ноутбук ASUS Vivobook S16 M3607KA-SH127', 42999, Label.TopSellers)
	const product2: Product = new Product('/img/569656238.webp', 'Ноутбук Acer Aspire Go 15 AG15-72P-51SC', 36999, Label.Sale)
	const product3: Product = new Product('/img/643348757.webp', 'Ноутбук Lenovo IdeaPad Slim 3 15AMN8', 33999, Label.TopSellers)
	const product4: Product = new Product('/img/664015339.webp', 'Ноутбук Lenovo IdeaPad Slim 3 15AMN8', 7345, Label.TopSellers)

	const shop: Shop = new Shop('products-items', [product1, product2, product3, product4])
	shop.createdProducts()
})
//==========================================================================================================================================================
// Задача 6.
// Дано список спортсменів.
// Потрібно сформувати список тих, які будуть брати участь у змаганні.
// При цьому є два стовпці. В одному відображені всі спортсмени, в іншому – список тих, хто був вибраний.
// При натисканні на зелену стрілку спортсмен переміщається у список для змагань.
// При натисканні на червону стрілку спортсмен переміщається у загальний список.
window.addEventListener('load', () => {
	class Athlet {
		#nameAthlet: string
		#select: boolean = false
		#li!: HTMLLIElement
		#arrow!: HTMLButtonElement
		constructor(nameAthlet: string) {
			if (!nameAthlet) throw new Error("Не вказане ім'я спортсмена")
			this.#nameAthlet = nameAthlet
		}
		get nameAthlet(): string {
			return this.#nameAthlet
		}
		get select(): boolean {
			return this.#select
		}
		get li(): HTMLLIElement {
			return this.#li
		}
		get arrow(): HTMLButtonElement {
			return this.#arrow
		}
		creationElement(): HTMLLIElement {
			const li: HTMLLIElement = document.createElement('li')
			this.#li = li
			li.innerText = this.#nameAthlet
			const arrow: HTMLButtonElement = document.createElement('button')
			this.#arrow = arrow
			arrow.innerText = '→'
			arrow.style.color = 'green'
			li.append(arrow)
			return li
		}
		switching(): void {
			this.#select = !this.#select
			if (this.#select) {
				this.#arrow.innerText = '←'
				this.#arrow.style.color = 'red'
			} else {
				this.#arrow.innerText = '→'
				this.#arrow.style.color = 'green'
			}
		}
	}
	class Athlets {
		#athletes: Athlet[] = []
		#idContainer: string
		#generalList!: HTMLUListElement
		#favoritesList!: HTMLUListElement
		constructor(athletes: Athlet[], idContainer: string) {
			if (!idContainer) throw new Error("Не вказаний id контейнера")
			this.#idContainer = idContainer
			this.#athletes = athletes
		}
		get athletes(): Athlet[] {
			return this.#athletes
		}
		get idContainer(): string {
			return this.#idContainer
		}
		get generalList(): HTMLUListElement {
			return this.#generalList
		}
		get favoritesList(): HTMLUListElement {
			return this.#favoritesList
		}
		creationMarkup(): void {
			const container: HTMLElement = document.getElementById(this.#idContainer) as HTMLElement
			const firstWrapper: HTMLDivElement = document.createElement('div')
			const secondWrapper: HTMLDivElement = document.createElement('div')
			const firstTitle: HTMLHeadingElement = document.createElement('h3')
			firstTitle.innerText = 'Загальний список'
			const secondTitle: HTMLHeadingElement = document.createElement('h3')
			secondTitle.innerText = 'Список обраних для змагання'
			const firstList: HTMLUListElement = document.createElement('ul')
			this.#generalList = firstList
			const secondList: HTMLUListElement = document.createElement('ul')
			this.#favoritesList = secondList
			firstWrapper.append(firstTitle, firstList)
			secondWrapper.append(secondTitle, secondList)
			container.append(firstWrapper)
			container.append(secondWrapper)
			for (const athlet of this.#athletes) {
				firstList.append(athlet.creationElement())
				athlet.arrow.onclick = () => this.moving(athlet)
			}
		}
		moving(athlet: Athlet): void {
			athlet.switching()
			if (athlet.select) {
				this.#favoritesList.append(athlet.li)
			} else this.#generalList.append(athlet.li)
		}
	}

	const athlet1: Athlet = new Athlet('Athlet-1')
	const athlet2: Athlet = new Athlet('Athlet-2')
	const athlet3: Athlet = new Athlet('Athlet-3')
	const athlet4: Athlet = new Athlet('Athlet-4')
	const athlet5: Athlet = new Athlet('Athlet-5')

	const athlets: Athlets = new Athlets([athlet1, athlet2, athlet3, athlet4, athlet5], 'athletes-container')
	athlets.creationMarkup()
})
//==========================================================================================================================================================
// Задача 7.
// Відобразити падаючий сніг.
// Сніжинка з’являється у верхній частині екрану(top = 0) і з випадковою швидкістю рухається вниз(у setInterval викликати метод, у якому додавати крок до top).
// Як тільки сніжинка досягає нижньої частини екрану(top > maxTop) вона знову повинна з’явитись у верхній частині екрану(top = 0).
window.addEventListener('load', () => {
	class Snowflake {
		#top: number = 0
		#left: number
		#maxTop: number
		#speed: number
		#snowflake!: HTMLSpanElement
		constructor(left: number, maxTop: number, speed: number, startTop: number) {
			if (!isFinite(left) || left < 0) throw new Error("Некоректне значення лівої позиції")
			if (!isFinite(maxTop) || maxTop <= 0) throw new Error("Некоректне значення максимальної висоти")
			if (!isFinite(speed) || speed <= 0) throw new Error("Некоректне значення швидкості")
			if (!isFinite(startTop)) throw new Error("Некоректна початкова висота")
			this.#left = left
			this.#maxTop = maxTop
			this.#speed = speed
			this.#top = startTop
		}
		get top(): number {
			return this.#top
		}
		get left(): number {
			return this.#left
		}
		get maxTop(): number {
			return this.#maxTop
		}
		get speed(): number {
			return this.#speed
		}
		creationElement(): HTMLSpanElement {
			const snowflake: HTMLSpanElement = document.createElement('span')
			snowflake.innerText = '❄'
			snowflake.classList.add('snow__flake')
			snowflake.style.top = `${this.#top}px`
			snowflake.style.left = `${this.#left}px`
			snowflake.style.fontSize = `${Math.floor(Math.random() * 13) + 10}px`
			this.#snowflake = snowflake
			return snowflake
		}
		fallBackOneStep(): void {
			this.#top += this.#speed
			if (this.#top > this.#maxTop) this.#top = 0
			this.#snowflake.style.top = `${this.#top}px`
		}
	}

	class Snowfall {
		#idContainer: string
		#countSnowflakes: number
		#snowflakes: Snowflake[] = []
		constructor(idContainer: string, countSnowflakes: number) {
			if (!idContainer) throw new Error("Не вказаний id контейнера")
			if (!isFinite(countSnowflakes) || countSnowflakes <= 0) throw new Error("Некоректна кількість сніжинок")
			this.#idContainer = idContainer
			this.#countSnowflakes = countSnowflakes
		}
		get idContainer(): string {
			return this.#idContainer
		}
		get countSnowflakes(): number {
			return this.#countSnowflakes
		}
		get snowflakes(): Snowflake[] {
			return this.#snowflakes
		}
		static randomNumber(minNumber: number, maxNumber: number): number {
			return Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber)
		}
		creatingSnowflakes(): void {
			const container: HTMLElement = document.getElementById(this.#idContainer) as HTMLElement
			const width: number = container.clientWidth
			const height: number = container.clientHeight
			for (let i = 0; i < this.#countSnowflakes; i++) {
				const left: number = Snowfall.randomNumber(0, width)
				const speed: number = Math.random() * 2 + 1
				const startTop: number = -Snowfall.randomNumber(0, height)
				const snowflake: Snowflake = new Snowflake(left, height, speed, startTop)
				this.#snowflakes.push(snowflake)
				container.append(snowflake.creationElement())
			}
		}
		launching(): void {
			setInterval(() => {
				for (const snowflake of this.#snowflakes) {
					snowflake.fallBackOneStep()
				}
			}, 30)
		}
	}

	const snowfall: Snowfall = new Snowfall('snow-container', 50)
	snowfall.creatingSnowflakes()
	snowfall.launching()
})
//==========================================================================================================================================================
