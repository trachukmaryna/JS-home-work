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
		constructor(readonly city: string, readonly street: string, readonly houseNumber: number) {
			if (!this.city || !this.street || !isFinite(this.houseNumber) || this.houseNumber <= 0) throw new Error("Некоректна адреса")
		}
		toString(): string {
			return `Місто: ${this.city}, вулиця: ${this.street}, номер будинку: ${this.houseNumber}`
		}
	}

	class Car {
		constructor(readonly carBrand: string, readonly licensePlateNumber: string, private _typeOfBreakdown: string, readonly ownerPhoneNumber: string) {
			if (!carBrand) throw new Error("Невказана марка автомобіля")
			if (!licensePlateNumber) throw new Error("Невказаний номер автомобіля")
			if (!_typeOfBreakdown) throw new Error("Невказаний тип поломки")
			if (!ownerPhoneNumber) throw new Error("Невказаний власник автомобіля")
		}
		get typeOfBreakdown(): string {
			return this._typeOfBreakdown
		}
		set typeOfBreakdown(newTypeOfBreakdown: string) {
			if (!newTypeOfBreakdown) throw new Error("Порожній тип поломки!")
			this._typeOfBreakdown = newTypeOfBreakdown
		}
		toString(): string {
			return `Марка автомобіля:${this.carBrand}, номер автомобіля:${this.licensePlateNumber}, тип поломки:${this._typeOfBreakdown} , телефон власника:${this.ownerPhoneNumber} `
		}
	}

	class Garage {
		readonly address: Address
		#cars: Car[] = []
		constructor(readonly owner: string, city: string, street: string, houseNumber: number) {
			if (!owner) throw new Error("Невказаний власник гаражу")
			this.address = new Address(city, street, houseNumber)
		}
		get cars(): Car[] {
			return [...this.#cars]
		}
		parkCarInGarage(newCar: Car): void {
			if (this.#cars.some((car) => car.licensePlateNumber === newCar.licensePlateNumber)) throw new Error("Така машина вже в гаражі")
			this.#cars.push(newCar)
		}
		removeCarFromGarage(carNumber: string): void {
			if (!this.#cars.some((car) => car.licensePlateNumber === carNumber)) throw new Error("Такої машини в гаражі немає")
			this.#cars = this.#cars.filter((car) => car.licensePlateNumber !== carNumber)
		}
		toString(): string {
			return `Адреса гаражу: ${this.address}, власник ${this.owner}, машини в гаражі ${this.#cars.join('; ')}`
		}
	}
	try {
		const car1: Car = new Car('Audi', 'AO6123KO', 'Не заводиться', '+3803455226544')
		const car2: Car = new Car('Toyota', 'AE7523ВК', 'Не горять фари', '+3803485216963')
		const car3: Car = new Car('Volkswagen', 'СВ3645ДП', 'Не працює пічка', '+380384521268')

		const garage: Garage = new Garage('Сергій', 'Кривий Ріг', 'Незалежності України', 5)

		garage.parkCarInGarage(car1)
		garage.parkCarInGarage(car2)
		garage.parkCarInGarage(car3)

		car1.typeOfBreakdown = 'Розряджений акумулятор'

		garage.removeCarFromGarage('AE7523ВК')

		console.log(garage.toString())
	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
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
		static countPositiveElements(array: number[]): number {
			let positiveCount: number = 0
			for (const element of array) {
				if (element > 0) positiveCount++
			}
			return positiveCount
		}
		static countNegativeElements(array: number[]): number {
			let negativeCount: number = 0
			for (const element of array) {
				if (element < 0) negativeCount++
			}
			return negativeCount
		}
		static countOccurrences(array: number[], targetNumber: number): number {
			let matchCount: number = 0
			for (const element of array) {
				if (element === targetNumber) matchCount++
			}
			return matchCount
		}
	}
	try {
		const array: number[] = [18, 25, 33, 10, 14, 18, -5, 95, 14, 25, 18, -10]

		const positiveCount: number = ArrayOperations.countPositiveElements(array)
		const negativeCount: number = ArrayOperations.countNegativeElements(array)
		const targetNumber: number = 18
		const occurrencesCount: number = ArrayOperations.countOccurrences(array, targetNumber)

		console.log(`Кількість позитивних чисел: ${positiveCount}, кількість негативних  ${negativeCount}, кількість входжень числа ${targetNumber} складає ${occurrencesCount}`)
	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
	}
}
//==========================================================================================================================
// Задача № 3
// Створити службове авто (водій, марка, номер).
// Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.
if (confirm('Почнемо? Задача № 3')) {
	class Car {
		constructor(readonly driver: string, readonly brand: string, readonly number: string) {
			if (!driver) throw new Error("Невказаний водій")
			if (!brand) throw new Error("Невказана марка авто")
			if (!number) throw new Error("Невказаний номер авто")
		}
		toString(): string {
			return `${this.driver} ${this.brand} ${this.number}`
		}
	}

	class CompanyCar {
		static #carObject: CompanyCar | undefined
		car!: Car
		constructor(car: Car) {
			if (CompanyCar.#carObject) return CompanyCar.#carObject
			this.car = car
			CompanyCar.#carObject = this
		}
		toString(): string {
			return `Company Car: ${this.car}`
		}
	}

	try {
		const auto: Car = new Car('Петро', 'Audi', 'AE3548FR')
		const companyAuto = new CompanyCar(auto)
		const newAuto: Car = new Car('Сергій', 'Volkswagen', 'AE3548FR')
		const newCompanyAuto = new CompanyCar(newAuto)

		console.log(`${companyAuto}`)
		console.log(`${newCompanyAuto}`)
	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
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
		static #reminderObject: Reminder | undefined
		#numberOfSeconds: number = 0
		#message: string = ''
		#count: number = 0
		#timerId: number = 0
		constructor(numberOfSeconds: number, message: string) {
			if (Reminder.#reminderObject) return Reminder.#reminderObject
			if (!isFinite(numberOfSeconds) || numberOfSeconds <= 0) throw new Error("Некоректна кількість секунд")
			if (!message) throw new Error("Пусте повідомлення")
			this.#numberOfSeconds = numberOfSeconds
			this.#message = message
			Reminder.#reminderObject = this
		}
		get numberOfSeconds(): number {
			return this.#numberOfSeconds
		}
		get message(): string {
			return this.#message
		}
		set message(newMessage) {
			if (!newMessage) throw new Error("Пусте повідомлення")
			this.#message = newMessage
		}
		startReminder(): void {
			this.#timerId = setInterval(() => {
				this.#count++
				console.log(`${this.#message}. Кількість нагадувань ${this.#count}`)
			}, this.#numberOfSeconds * 1000)
		}
		stopReminder(): void {
			clearInterval(this.#timerId)
			console.log('Зупинено!')
		}
		toString(): string {
			return `Повідомлення ${this.#message}. Кількість нагадувань ${this.#count}`
		}
	}

	try {
		const numberOfSeconds: number = 3
		const message: string = 'Випий води!'
		const reminder: Reminder = new Reminder(numberOfSeconds, message)

		reminder.startReminder()

		setTimeout(() => {
			reminder.stopReminder()
			console.log(reminder.toString())
		}, 10000)

		setTimeout(() => {
			reminder.message = 'Розімнись!'
		}, 5000)
	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
	}
}
//==========================================================================================================================
//Задача № 5
//Склад.
// База товарів, які зберігаються на складі: назва товару, одиниця виміру, кількість, фірма виробник (назва, реєстраційний номер).
// Організувати реєстрацію/відвантаження товарів, фільтрація за назвою товару, фільтрація за назвою фірми
if (confirm('Почнемо? Задача № 5')) {
	enum UnitOfMeasurement {
		kg = 'кг',
		pcs = 'шт',
		liter = 'літр'
	}

	class ManufacturingFirm {
		constructor(readonly companyName: string, readonly registrationNumber: string) {
			if (!companyName) throw new Error("Не вказана назва фірми виробника")
			if (!registrationNumber) throw new Error("Не вказаний реєстраційний номер фірми виробника")
		}
		toString(): string {
			return `назва фірми: ${this.companyName}, реєстраційний номер: ${this.registrationNumber}`
		}
	}

	class Product {
		constructor(readonly productName: string, readonly unitOfMeasurement: UnitOfMeasurement, private _numberOfProducts: number, readonly manufacturingFirm: ManufacturingFirm) {
			if (!productName) throw new Error("Некоректна назва товару")
			if (!isFinite(_numberOfProducts) || _numberOfProducts <= 0) throw new Error("Некоректна кількість товару")
		}
		get numberOfProducts(): number {
			return this._numberOfProducts
		}
		set numberOfProducts(newNumberOfProducts) {
			if (!isFinite(newNumberOfProducts) || newNumberOfProducts < 0) throw new Error("Некоректна кількість продуктів")
			this._numberOfProducts = newNumberOfProducts
		}
		toString(): string {
			return `Назва товару: ${this.productName} <br> Одиниці виміру: ${this.unitOfMeasurement} <br> Кількість: ${this._numberOfProducts} <br> Фірма виробник: ${this.manufacturingFirm} `
		}
	}

	class Warehouse {
		#products: Product[] = []
		private productSearch(productName: string, registrationNumber: string): Product | undefined {
			return this.#products.find((product) => product.productName === productName && product.manufacturingFirm.registrationNumber === registrationNumber)
		}
		arrivalAtWarehouse(product: Product): void {
			const searchProduct: Product | undefined = this.productSearch(product.productName, product.manufacturingFirm.registrationNumber)
			if (searchProduct) searchProduct.numberOfProducts += product.numberOfProducts
			else
				this.#products.push(product)
		}
		private quantityCheck(productName: string, registrationNumber: string, numberOfProducts: number): Product {
			if (!isFinite(numberOfProducts) || numberOfProducts <= 0) throw new Error("Некоректна кількість товару")
			const searchProduct: Product | undefined = this.productSearch(productName, registrationNumber)
			if (!searchProduct) throw new Error("Такого товару немає на складі")
			if (searchProduct.numberOfProducts < numberOfProducts) throw new Error("Недостатня кількість товару")
			return searchProduct
		}
		withdrawalFromWarehouse(product: Product): void {
			const searchProduct: Product = this.quantityCheck(product.productName, product.manufacturingFirm.registrationNumber, product.numberOfProducts)
			searchProduct.numberOfProducts -= product.numberOfProducts
		}
		filteringByProductName(productName: string): Product[] {
			return this.#products.filter((product) => product.productName === productName)
		}
		filteringByCompanyName(companyName: string): Product[] {
			return this.#products.filter((product) => product.manufacturingFirm.companyName === companyName)
		}
		toString(): string {
			return `Товари на складі: ${this.#products.join("<br><br>")}`
		}
	}

	try {
		const firm1: ManufacturingFirm = new ManufacturingFirm('Злагода', '12345566')
		const firm2: ManufacturingFirm = new ManufacturingFirm('Ліптон', '335545555')

		const product1: Product = new Product('Молоко', UnitOfMeasurement.liter, 100, firm1)
		const product2: Product = new Product('Чай', UnitOfMeasurement.pcs, 500, firm2)
		const product3: Product = new Product('Молоко', UnitOfMeasurement.liter, 80, firm1)

		const warehouse = new Warehouse()

		warehouse.arrivalAtWarehouse(product1)
		warehouse.arrivalAtWarehouse(product2)
		warehouse.arrivalAtWarehouse(product3)

		const productWithdrawal1 = new Product('Молоко', UnitOfMeasurement.liter, 20, firm1)
		const productWithdrawal2 = new Product('Чай', UnitOfMeasurement.pcs, 100, firm2)
		warehouse.withdrawalFromWarehouse(productWithdrawal1)
		warehouse.withdrawalFromWarehouse(productWithdrawal2)

		console.log(warehouse.filteringByProductName('Молоко'))
		console.log(warehouse.filteringByCompanyName('Ліптон'))

		console.log(warehouse.toString())

	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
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
		static #dollarExchangeRate: number = 45.43
		constructor(private _amountInDollarEquivalent: number = 0) {
			if (!isFinite(_amountInDollarEquivalent) || _amountInDollarEquivalent < 0) throw new Error("Некорктна сума")
		}
		get amountInDollarEquivalent() {
			return this._amountInDollarEquivalent
		}
		static get dollarExchangeRate() {
			return TMoney.#dollarExchangeRate
		}
		static set dollarExchangeRate(newDollarExchangeRate) {
			if (!isFinite(newDollarExchangeRate) || newDollarExchangeRate <= 0) throw new Error("Некорктний курс")
			TMoney.#dollarExchangeRate = newDollarExchangeRate
		}
		private convetToDollars(sum: number): number {
			if (!isFinite(sum) || sum <= 0) throw new Error("Некоректна сума")
			return sum / TMoney.dollarExchangeRate
		}
		hryvniaAddition(sum: number): void {
			this._amountInDollarEquivalent += this.convetToDollars(sum)
		}
		hryvniasWithdrawing(sum: number): void {
			const amountInDollars = this.convetToDollars(sum)
			if (amountInDollars > this._amountInDollarEquivalent) throw new Error("Недостатньо коштів для зняття")
			this._amountInDollarEquivalent -= amountInDollars
		}
		toString(): string {
			return `Загальна сума ${this._amountInDollarEquivalent.toFixed(2)}; курс доллара до гривні: ${TMoney.#dollarExchangeRate}`
		}
	}
	try {
		const amountInDollarEquivalent = 800
		const tMoney: TMoney = new TMoney(amountInDollarEquivalent)
		const sumToAdd = 350
		tMoney.hryvniaAddition(sumToAdd)
		const sumToWithdrawing = 200
		tMoney.hryvniasWithdrawing(sumToWithdrawing)
		console.log(TMoney.dollarExchangeRate)
		console.log(tMoney.toString())
	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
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
		static #errors: number = 0
		static #warnings: number = 0
		static #messages: number = 0
		private static checkForEmptyText(text: string): void {
			if (!text) throw new Error("Порожній текст методу")
		}
		static errorLogging(errorText: string): void {
			Logging.checkForEmptyText(errorText)
			Logging.#errors += 1
			console.log(`Помилка: ${errorText}`)
		}
		static warningLogging(warningText: string): void {
			Logging.checkForEmptyText(warningText)
			Logging.#warnings += 1
			console.log(`Попередження: ${warningText}`)
		}
		static messageLogging(messageText: string): void {
			Logging.checkForEmptyText(messageText)
			Logging.#messages += 1
			console.log(`Повідомлення: ${messageText}`)
		}
		static showStatistics(): string {
			return `Кількість помилок: ${Logging.#errors}, кількість попереджень: ${Logging.#warnings}, кількість повідомлень: ${Logging.#messages}`
		}
	}
	try {
		Logging.errorLogging('Помилка 1')
		Logging.errorLogging('Помилка 2')
		Logging.errorLogging('Помилка 3')

		Logging.warningLogging('Попередження 1')

		Logging.messageLogging('Повідомлення 1')
		Logging.messageLogging('Повідомлення 2')

		console.log(Logging.showStatistics())
	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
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
		readonly id: number
		static #nextId: number = 1
		static readonly maxRating: number = 5
		constructor(readonly fullName: string, readonly yearOfRegistration: number, readonly rating: number) {
			if (!isFinite(yearOfRegistration) || yearOfRegistration > new Date().getFullYear() || yearOfRegistration <= 0) throw new Error("Некоректний рік")
			if (!isFinite(rating) || rating < 0) throw new Error("Некоректний рейтинг")
			if (rating > Seller.maxRating) throw new Error("Некоректна оцінка")
			if (!fullName) throw new Error("Некоректний П.І.Б.")
			this.id = Seller.#nextId++
		}
		toString(): string {
			return `ID продавця: ${this.id}, П.І.Б.: ${this.fullName}, рік реєстрації: ${this.yearOfRegistration}, рейтинг: ${this.rating}`
		}
	}

	class Buyer {
		readonly id: number
		static #nextId: number = 1
		static readonly maxRating: number = 5
		constructor(readonly fullName: string, readonly rating: number, readonly numberOfPurchases: number) {
			if (!isFinite(rating) || rating < 0) throw new Error("Некоректний рейтинг")
			if (rating > Buyer.maxRating) throw new Error("Некоректна оцінка")
			if (!fullName) throw new Error("Некоректний П.І.Б.")
			if (!isFinite(numberOfPurchases) || numberOfPurchases < 0) throw new Error("Некоректна кількість покупок")
			this.id = Buyer.#nextId++
		}
		toString(): string {
			return `ID покупця: ${this.id}, П.І.Б.: ${this.fullName}, рейтинг: ${this.rating}, кількість покупок: ${this.numberOfPurchases}`
		}
	}

	class Warehouse {
		readonly id: number
		static #nextId: number = 1
		constructor(readonly warehouseNumber: number, readonly warehouseAddress: string) {
			if (!isFinite(warehouseNumber) || warehouseNumber <= 0) throw new Error("Некоректний номер складу")
			if (!warehouseAddress) throw new Error("Некоректна адреса")
			this.id = Warehouse.#nextId++
		}
		toString(): string {
			return `ID складу: ${this.id}, номер складу: ${this.warehouseNumber}, адреса: ${this.warehouseAddress}`
		}
	}

	class Product {
		readonly id: number
		static #nextId: number = 1
		constructor(readonly nameProduct: string, readonly price: number, readonly sellerId: number, readonly warehouseId: number) {
			if (!nameProduct) throw new Error("Некоректна назва товару")
			if (!isFinite(price) || price <= 0) throw new Error("Некоректна ціна товару")
			if (!isFinite(sellerId) || sellerId <= 0) throw new Error("Некоректний Id продавця")
			if (!isFinite(warehouseId) || warehouseId <= 0) throw new Error("Некоректний Id складу")
			this.id = Product.#nextId++
		}
		toString(): string {
			return `Назва товару: ${this.nameProduct}, ціна: ${this.price}, id продавця: ${this.sellerId}, id складу: ${this.warehouseId}`
		}
	}

	class Store {
		#sellers: Seller[] = []
		#buyers: Buyer[] = []
		#warehouses: Warehouse[] = []
		#products: Product[] = []
		constructor(readonly nameStore: string) {
			if (!nameStore) throw new Error("Некоректна назва")
		}
		get sellers(): Seller[] {
			return [...this.#sellers]
		}
		get buyers(): Buyer[] {
			return [...this.#buyers]
		}
		get warehouses(): Warehouse[] {
			return [...this.#warehouses]
		}
		get products(): Product[] {
			return [...this.#products]
		}
		private checkSellerExists(sellerId: number): void {
			if (!this.#sellers.some((seller) => seller.id === sellerId)) throw new Error("Продавця з таким id не існує")
		}
		private checkWarehouseExists(warehouseId: number): void {
			if (!this.#warehouses.some((warehouse) => warehouse.id === warehouseId)) throw new Error("Складу з таким id не існує")
		}
		addSeller(seller: Seller): void {
			this.#sellers.push(seller)
		}
		addBuyer(buyer: Buyer): void {
			this.#buyers.push(buyer)
		}
		addWarehouse(warehouse: Warehouse): void {
			this.#warehouses.push(warehouse)
		}
		addProduct(product: Product): void {
			this.checkSellerExists(product.sellerId)
			this.checkWarehouseExists(product.warehouseId)
			this.#products.push(product)
		}
		toString(): string {
			return `Назва магазину: ${this.nameStore}, продавці: ${this.#sellers.join('; ')}, покупці: ${this.#buyers.join('; ')}, склади: ${this.#warehouses.join('; ')}, продукти: ${this.#products.join('; ')}`
		}
	}
	try {
		const seller1 = new Seller("Продавець 1", 2012, 4)
		const seller2 = new Seller("Продавець 2", 2015, 5)
		const seller3 = new Seller("Продавець 3", 2025, 3)

		const buyer1 = new Buyer('Покупець 1', 4, 10)
		const buyer2 = new Buyer('Покупець 2', 5, 50)

		const warehouse1 = new Warehouse(1, 'Кривий Ріг, вул. Свободи 255')
		const warehouse2 = new Warehouse(2, 'Київ, вул. Незалежності 3')
		const warehouse3 = new Warehouse(3, 'Ужгород, вул. Набережна Незалежності 1')

		const product1 = new Product('Молоко', 30, 1, 2)
		const product2 = new Product('Хліб', 50, 2, 3)
		const product3 = new Product('Чай', 100, 3, 1)

		const shop = new Store('Магазин')

		shop.addSeller(seller1)
		shop.addSeller(seller2)
		shop.addSeller(seller3)

		shop.addBuyer(buyer1)
		shop.addBuyer(buyer2)

		shop.addWarehouse(warehouse1)
		shop.addWarehouse(warehouse2)
		shop.addWarehouse(warehouse3)

		shop.addProduct(product1)
		shop.addProduct(product2)
		shop.addProduct(product3)

		console.log(`${shop}`)

	} catch (error: Error) {
		console.log(`${error?.message ?? 'Помилка'} `)
	}
}
//==========================================================================================================================
