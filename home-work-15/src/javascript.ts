//Задача 0, Дано два об’єкта. Обидва містять масив цілих чисел.
//При цьому у одному з них є функція знаходження суми,
//а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням.
//Використати обидва методи стосовно обидвох об’єктів(використати call, apply)
if (confirm('Почнемо? Задача № 0')) {
	// 1. Функція знаходження суми
	const firstObject = {
		numbers: [2, 5, 6, 8, 9],
		getSum: function (): number {
			return this.numbers.reduce((prevSum, number) => prevSum + number, 0)
		}
	}

	// 2. Функція перевірки та меж
	function getBounds(): [number, number] {
		const minNumber = parseInt(prompt('Введіть мінімальне значення') ?? '')
		const maxNumber = parseInt(prompt('Введіть максимальне значення') ?? '')
		if (!isFinite(minNumber) || !isFinite(maxNumber) || minNumber >= maxNumber) throw new Error("Некоректні дані")
		return [minNumber, maxNumber]
	}
	const bounds: [number, number] = getBounds()

	// 3. Функція добутку тих, які знаходяться між заданими мінімальним і максимальних значенням
	const secondObject = {
		numbers: [6, 4, 3, 1, 10],
		getProduct: function (minNumber: number, maxNumber: number): number | null {
			return this.numbers.reduce((prevProd: number | null, number: number) => {
				if (number > minNumber && number < maxNumber) {
					if (prevProd === null) return number
					return prevProd * number
				}
				return prevProd
			}, null)
		}
	}

	const productForFirstObject: number | null = secondObject.getProduct.apply(firstObject, bounds)
	const productForSecondObject: number | null = secondObject.getProduct.call(secondObject, bounds[0], bounds[1])

	const sumForSecondObject: number = firstObject.getSum.apply(secondObject)
	const sumForFirstObject: number = firstObject.getSum.call(firstObject)

	if (productForSecondObject === null) console.log(`У діапазоні чисел немає для другого об'єкта`)
	else console.log(`Добуток з call для другого об'єкту: ${productForSecondObject}`)
	console.log(`Сума з apply для другого об'єкту: ${sumForSecondObject}`)

	if (productForFirstObject === null) console.log(`У діапазоні чисел немає для першого об'єкта`)
	else console.log(`Добуток з apply для першого об'єкту: ${productForFirstObject}`)
	console.log(`Сума з call для першого об'єкту: ${sumForFirstObject}`)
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
		field: [] as number[],
		fillTheFieldWithZeros: function (): void {
			this.field = new Array(10).fill(0)
		},
		// Методи(дії)
		placeRabbits: function (countOfRabbits: number): void {
			const randomMinIndex: number = 0
			const randomMaxIndex: number = this.field.length - 1
			let placedRabbits: number = 0
			if (countOfRabbits > this.field.length || countOfRabbits <= 0 || this.field.length === 0) throw new Error("Некоректні дані")
			while (countOfRabbits > placedRabbits) {
				const randomPlace: number = Math.floor(Math.random() * (randomMaxIndex - randomMinIndex + 1) + randomMinIndex)
				if (this.field[randomPlace] === 0) {
					this.field[randomPlace] = 1
					placedRabbits++
				}
			}
		},
		// Метод пострілу(задається позиція пострілу)
		shoot: function (cellNumber: number): boolean {
			if (cellNumber < 0 || cellNumber >= this.field.length || !Number.isInteger(cellNumber)) throw new Error("Такої клітинки не існує")
			if (this.field[cellNumber] === 1) {
				this.field[cellNumber] = 0
				return true
			}
			return false
		},
		// Виведення ігрового поля
		displayGameBoard: function (): string {
			return this.field.map(() => "*").toString()
		}
	}

	const countOfRabbits: number = 3

	shootingGallery.fillTheFieldWithZeros()
	shootingGallery.placeRabbits(countOfRabbits)
	console.log(shootingGallery.displayGameBoard())

	const numberOfShots: number = 5
	for (let i = 0; i < numberOfShots; i++) {
		const cellNumber: number = parseInt(prompt('Введіть номер клітинки') ?? '')
		if (shootingGallery.shoot(cellNumber)) {
			console.log('Влучив')
			if (!shootingGallery.field.includes(1)) {
				console.log(`Усі зайці спіймані!`)
				break
			}
		}
		else console.log('Промахнувся')
	}

	if (shootingGallery.field.includes(1)) console.log(`Закінчились постріли`)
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
	type Car = {
		brand: string,
		fuelTankCapacity: number,
		currentFuelLiters: number,
		seatsCount: number,
		passengersCount: number,
		refuelByLiters(litersToAdd: number): void,
		displayPassengersCount(): string,
		addPassengers(passengersToAdd: number): void,
		removePassengers(passengersToRemove: number): void
	}

	const car: Car = {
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
		refuelByLiters: function (litersToAdd: number): void {
			if (!isFinite(litersToAdd) || litersToAdd <= 0) throw new Error("Некоректна кількість літрів")
			if (this.currentFuelLiters + litersToAdd > this.fuelTankCapacity) throw new Error("Перевищення ємності баку")
			this.currentFuelLiters += litersToAdd
		},
		// Виведення кількості пасажирів
		displayPassengersCount: function (): string {
			return `кількість пасажирів: ${this.passengersCount}`
		},
		// Додавання пасажирів
		addPassengers: function (passengersToAdd: number): void {
			if (passengersToAdd <= 0 || !Number.isInteger(passengersToAdd)) throw new Error("Некоректна кількість пасажирів")
			if (this.passengersCount + passengersToAdd > this.seatsCount - 1) throw new Error("Перевищення кількості місць")
			this.passengersCount += passengersToAdd
		},
		// Висадка пасажирів
		removePassengers: function (passengersToRemove: number): void {
			if (passengersToRemove <= 0 || !Number.isInteger(passengersToRemove)) throw new Error("Некоректна кількість пасажирів")
			if (this.passengersCount < passengersToRemove) throw new Error("Недостатня кількість пасажирів для висадки")
			this.passengersCount -= passengersToRemove
		}
	}

	const litersToAdd: number = 15
	car.refuelByLiters(litersToAdd)
	console.log(`В баці після заправки ${car.currentFuelLiters} літрів`)

	const passengersToAdd: number = 2
	car.addPassengers(passengersToAdd)
	console.log(`Після посадки ${car.displayPassengersCount()}`)

	const passengersToRemove: number = 1
	car.removePassengers(passengersToRemove)
	console.log(`Після висадки ${car.displayPassengersCount()}`)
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
		numberToCheck: number
		// Кількість правильних відповідей
		correctAnswersCount: number
		// Кількість неправильних відповідей
		incorrectAnswersCount: number
		currentMultiplier: number
		constructor(numberToCheck: number) {
			this.numberToCheck = numberToCheck
			this.correctAnswersCount = 0
			this.incorrectAnswersCount = 0
			this.currentMultiplier = 1
		}
		// Генерування прикладу(метод випадковим чином визначає друге число, перше число фіксоване)
		generateExample(): string {
			const minNumber: number = 1
			const maxNumber: number = 10
			this.currentMultiplier = Math.floor(Math.random() * (maxNumber - minNumber + 1) + minNumber)
			return `${this.numberToCheck} * ${this.currentMultiplier} = ?`
		}
		// Перевірка правильності вказаної відповіді
		checkExampleResult(userAnswer: number): boolean {
			let isCorrect: boolean = false
			if (userAnswer === this.numberToCheck * this.currentMultiplier) {
				this.correctAnswersCount++
				isCorrect = true
			} else {
				this.incorrectAnswersCount++
			}
			return isCorrect
		}
		// render - виведення інформації про тестування на екран
		render(): string {
			return `Кількість правильних відповідей ${this.correctAnswersCount}; Кількість неправильних відповідей ${this.incorrectAnswersCount}`
		}
	}

	const numberToCheck: number = 7
	const multChecker: MultChecker = new MultChecker(numberToCheck)
	const examplesCount: number = 5

	for (let index = 0; index < examplesCount; index++) {
		const userAnswer: number = parseInt(prompt(`${multChecker.generateExample()}`) ?? '')
		const isCorrect: boolean = multChecker.checkExampleResult(userAnswer)
		if (isCorrect) alert('Правильно')
		else alert('Не правильно')
	}

	alert(multChecker.render())
}
//==========================================================================================================================
// Задача 4. Розробити клас Baner
// Поля
// Масив об’єктів(графічних зображень та посилань на сайти)
// методи
// Метод випадкового вибору об’єкта(графічного зображення та посилання)
// Метод виведення випадкового банера
if (confirm('Почнемо? Задача № 4')) {
	type ImageBanner = {
		graphicImage: string,
		websiteLink: string,
	}

	class Baner {
		// Масив об’єктів(графічних зображень та посилань на сайти)
		banners: ImageBanner[]
		constructor(banners: ImageBanner[]) {
			this.banners = banners

		}
		// Метод випадкового вибору об’єкта(графічного зображення та посилання)
		selectRandomBanner(): ImageBanner {
			const minIndex: number = 0
			const maxIndex: number = this.banners.length - 1
			const randomIndex: number = Math.floor(Math.random() * (maxIndex - minIndex + 1) + minIndex)
			return this.banners[randomIndex]
		}
		// Метод виведення випадкового банера
		displayRandomBanner(): void {
			const randomBanner: ImageBanner = this.selectRandomBanner()
			document.write(`
			<a href="${randomBanner.websiteLink}">
				<img src="${randomBanner.graphicImage}" alt="Банер">
			</a>
			`)
		}
	}

	const banners: ImageBanner[] = [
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
	]

	const baner: Baner = new Baner(banners)
	baner.displayRandomBanner()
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
		boysNames: string[]
		// Масив імен дівчат
		girlsNames: string[]
		constructor(boysNames: string[], girlsNames: string[]) {
			this.boysNames = boysNames
			this.girlsNames = girlsNames
		}
		// Метод випадкового вибору імені хлопця
		selectRandomBoyName(): string {
			const minIndex: number = 0
			const maxIndex: number = this.boysNames.length - 1
			const randomIndex: number = Math.floor(Math.random() * (maxIndex - minIndex + 1) + minIndex)
			return this.boysNames[randomIndex]
		}
		// Метод випадкового вибору імені дівчини
		selectRandomGirlName(): string {
			const minIndex: number = 0
			const maxIndex: number = this.girlsNames.length - 1
			const randomIndex: number = Math.floor(Math.random() * (maxIndex - minIndex + 1) + minIndex)
			return this.girlsNames[randomIndex]
		}
		// Метод виведення пари для танців
		displayDancePair(): void {
			const randomBoyName: string = this.selectRandomBoyName()
			const randomGirlName: string = this.selectRandomGirlName()
			console.log(`${randomBoyName} танцює з ${randomGirlName}`)
		}
		// Метод run, який ініціює через кожні 5 секунд виведення нової пари для танців
		run(delay: number, pairsCount: number): void {
			let shownPairs: number = 0
			const intervalId: number = setInterval(() => {
				this.displayDancePair()
				shownPairs++
				if (shownPairs === pairsCount) {
					clearInterval(intervalId)
				}
			}, delay)
		}
	}

	const boysNames: string[] = ["Олександр", "Іван", "Олексій"]
	const girlsNames: string[] = ["Поліна", "Ольга", "Яна"]
	const danceInstructor: DanceInstructor = new DanceInstructor(boysNames, girlsNames)
	const delay: number = 5000
	const pairsCount: number = 5
	danceInstructor.run(delay, pairsCount)
}
//==========================================================================================================================

