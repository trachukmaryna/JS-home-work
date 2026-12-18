// Задача 1. Розробити калькулятор
window.addEventListener('load', () => {
	class Calculator {
		// Метод додавання
		static addition(num1: number, num2: number): number {
			return num1 + num2
		}
		// Метод віднімання
		static subtraction(num1: number, num2: number): number {
			return num1 - num2
		}
		// Метод множення
		static multiplication(num1: number, num2: number): number {
			return num1 * num2
		}
		// Метод ділення
		static division(num1: number, num2: number): number {
			if (num2 === 0) throw new Error("You cannot divide by zero!")
			return num1 / num2
		}
	}
	//--------------------------------------------------------------------------------------------------------
	function readNumbersFromFields(): [number, number] {
		const firstInput = document.getElementById('number-first') as HTMLInputElement
		const firstNumber = Number(firstInput.value)
		const secondInput = document.getElementById('number-second') as HTMLInputElement
		const secondNumber = Number(secondInput.value)
		return [firstNumber, secondNumber]
	}
	//--------------------------------------------------------------------------------------------------------
	function showResult(text: string): void {
		const resultInput = document.getElementById('result') as HTMLInputElement
		resultInput.value = text
	}
	//--------------------------------------------------------------------------------------------------------
	function handleAddition(): void {
		const [firstNumber, secondNumber] = readNumbersFromFields()
		const addition = Calculator.addition(firstNumber, secondNumber)
		showResult(addition.toString())
	}
	document.getElementById('addition')!.onclick = handleAddition
	//--------------------------------------------------------------------------------------------------------
	function handleSubtraction(): void {
		const [firstNumber, secondNumber] = readNumbersFromFields()
		const subtraction = Calculator.subtraction(firstNumber, secondNumber)
		showResult(subtraction.toString())
	}
	document.getElementById('subtraction')!.onclick = handleSubtraction
	//--------------------------------------------------------------------------------------------------------
	function handleMultiplication(): void {
		const [firstNumber, secondNumber] = readNumbersFromFields()
		const multiplication = Calculator.multiplication(firstNumber, secondNumber)
		showResult(multiplication.toString())
	}
	document.getElementById('multiplication')!.onclick = handleMultiplication
	//--------------------------------------------------------------------------------------------------------
	function handleDivision(): void {
		try {
			const [firstNumber, secondNumber] = readNumbersFromFields()
			const division = Calculator.division(firstNumber, secondNumber)
			showResult(division.toString())
		} catch (error: unknown) {
			showResult(error instanceof Error ? error.message : 'Error')
		}
	}
	document.getElementById('division')!.onclick = handleDivision
})
//==========================================================================================================================================================
//Задача 2. Зробити конвертер валют (курси валют – константи у скрипті)
window.addEventListener('load', () => {
	const usdRate: number = 45.10
	const eurRate: number = 48.42

	function convert(amountInGrn: number, rate: number): number {
		if (amountInGrn <= 0) throw new Error("Incorrect amount!")
		return amountInGrn / rate
	}

	function handleConvert(): void {
		try {
			const grnInput: HTMLInputElement = document.getElementById('sum-in-grn') as HTMLInputElement
			const grnAmount: number = Number(grnInput.value)
			const usdAmount: number = convert(grnAmount, usdRate)
			const eurAmount: number = convert(grnAmount, eurRate)
			const eurInput: HTMLInputElement = document.getElementById('sum-in-eur') as HTMLInputElement
			eurInput.value = eurAmount.toFixed(2)
			const usdInput: HTMLInputElement = document.getElementById('sum-in-usd') as HTMLInputElement
			usdInput.value = usdAmount.toFixed(2)
		} catch (error: unknown) {
			alert(error instanceof Error ? error.message : 'Error')
		}
	}

	document.getElementById('convert')!.onclick = handleConvert
})
//==========================================================================================================================================================
// Задача 3. Користувач задає рік народження.Визначити кількість років користувача.
window.addEventListener('load', () => {
	const maxAge: number = 150
	const currentYear: number = new Date().getFullYear()

	function getAgeDifference(year: number): number {
		if (year > currentYear) throw new Error("The year of birth cannot be greater than the current year.")
		if (year < currentYear - maxAge) throw new Error("Invalid year.")
		return currentYear - year
	}

	function handleAgeCalculation(): void {
		try {
			const yearInput: HTMLInputElement = document.getElementById('year-of-birth') as HTMLInputElement
			const yearValue: number = Number(yearInput.value)
			const result: HTMLDivElement = document.getElementById('result-text') as HTMLDivElement
			const age: number = getAgeDifference(yearValue)
			result.innerText = `Your age: ${age} yr.`
		} catch (error: unknown) {
			alert(error instanceof Error ? error.message : 'Error')
		}
	}
	document.getElementById('result-button')!.onclick = handleAgeCalculation
})
//==========================================================================================================================================================
// Задача № 4. Наперед задано у скрипті масив зі списком бажань.
// Після завантаження сторінки випадковим чином вибираються 3 і відображаються у окремих div (їх треба створити і додати на сторінку)
window.addEventListener('load', () => {
	const wishList: string[] = [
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
	]

	function getRandomIndex(array: string[]) {
		const randomIndex: number = Math.floor(Math.random() * array.length)
		return randomIndex
	}
	function choiceOfWishes(array: string[]): string[] {
		const newWishlist: string[] = []
		const countWishes: number = 3
		while (newWishlist.length < countWishes) {
			const randomIndex: number = getRandomIndex(array)
			const wish: string = array[randomIndex]
			if (!newWishlist.includes(wish)) {
				newWishlist.push(wish)
			}
		}
		return newWishlist
	}

	const container = document.getElementById('wishlist') as HTMLDivElement

	const newWishlist = choiceOfWishes(wishList)
	for (let i = 0; i < newWishlist.length; i++) {
		const wishDiv = document.createElement('div')
		wishDiv.innerText = newWishlist[i]
		container.append(wishDiv)
	}
})
//==========================================================================================================================================================
// Задача 5. Відобразити таблицю з випадковими числами (її треба динамічно створити і вставити на сторінку). Кількість рядків і стовпців задає користувач.
window.addEventListener('load', () => {
	function createTable(rowsNumber: number, columnsNumber: number): HTMLTableElement {
		const table: HTMLTableElement = document.createElement('table')
		const minNum: number = 1
		const maxNum: number = 10
		for (let row = 0; row < rowsNumber; row++) {
			const tr = document.createElement('tr')
			for (let col = 0; col < columnsNumber; col++) {
				const td = document.createElement('td')
				const randomNum = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum
				td.innerText = `${randomNum}`
				tr.append(td)
			}
			table.append(tr)
		}
		return table
	}

	function handleCreateTable(): void {
		const tableContainer: HTMLDivElement = document.getElementById('dynamic-table') as HTMLDivElement
		const rowsInput: HTMLInputElement = document.getElementById("rows") as HTMLInputElement
		const rowsCount: number = Number(rowsInput.value)
		const columnsInput: HTMLInputElement = document.getElementById("columns") as HTMLInputElement
		const columnsCount: number = Number(columnsInput.value)
		tableContainer.innerHTML = ''
		const newTable: HTMLTableElement = createTable(rowsCount, columnsCount)
		tableContainer.append(newTable)
	}

	document.getElementById('create-table')!.onclick = handleCreateTable

})
//==========================================================================================================================================================
// Задача № 6. Користувач задає кількість оцінок і натискає на кнопку «get table».
// В результаті формується таблиця з input, куди користувач вводить оцінки.
// Після цього натискає на кнопку “get sum” і знаходить середнє значення.
window.addEventListener('load', () => {
	function createScoresTable(scoresNum: number): HTMLTableElement {
		const scoresTable: HTMLTableElement = document.createElement('table')
		const tr: HTMLTableRowElement = document.createElement('tr')
		for (let col = 0; col < scoresNum; col++) {
			const td: HTMLTableCellElement = document.createElement('td')
			const tdInput: HTMLInputElement = document.createElement('input')
			tdInput.type = 'number'
			tdInput.classList.add('grade')
			td.append(tdInput)
			tr.append(td)
		}
		scoresTable.append(tr)
		return scoresTable
	}

	function handleGetTable(): void {
		const scoreNumInput = document.getElementById("scores-number") as HTMLInputElement
		const scoresVal = Number(scoreNumInput.value)
		const scoresCont = document.getElementById("scores-table") as HTMLDivElement
		scoresCont.innerHTML = ''
		const newTable = createScoresTable(scoresVal)
		scoresCont.append(newTable)
	}
	document.getElementById('get-table')!.onclick = handleGetTable

	function handleGetAverage(): void {
		const gradeInputs: HTMLInputElement[] = Array.from(document.querySelectorAll<HTMLInputElement>('.grade'))
		const sum: number = gradeInputs.reduce((total, input) => total + Number(input.value), 0)
		const average: number = sum / gradeInputs.length
		const averageBlock: HTMLDivElement = document.getElementById('average') as HTMLDivElement
		averageBlock.innerText = `Average grade: ${average.toFixed(1)}`
	}
	document.getElementById('get-average')!.onclick = handleGetAverage
})
//==========================================================================================================================================================
// Задача 7. Подорож складається з 3 етапів.
// На кожному етапі користувач може вибрати один з видів транспорту(авто, автобус,літак - випадаючий список),
// харчування(сніданок, обід, вечеря – checkbоx)
// та одного з 3 - х гідів(використати - radio buttons).
// Ціни визначте самі.
// Підрахувати загальну вартість.
window.addEventListener('load', () => {
	function handleCalculateTravel(): void {
		const transportSelects: HTMLSelectElement[] = Array.from(document.querySelectorAll<HTMLSelectElement>('.transport__select'))
		const foodsInput: HTMLInputElement[] = Array.from(document.querySelectorAll<HTMLInputElement>('.food__input:checked'))
		const guidesInput: HTMLInputElement[] = Array.from(document.querySelectorAll<HTMLInputElement>('.guides input:checked'))
		const travelsSum = transportSelects.reduce((prevSum, travel) => prevSum + Number(travel.value), 0)
		const foodsSum = foodsInput.reduce((prevSum, food) => prevSum + Number(food.value), 0)
		const guidesSum = guidesInput.reduce((prevSum, guide) => prevSum + Number(guide.value), 0)
		const totalSum = travelsSum + foodsSum + guidesSum
		const resultBlock = document.getElementById('travel-sum') as HTMLDivElement
		resultBlock.innerText = `Total sum: ${totalSum}`
	}
	document.getElementById('travel-btn')!.onclick = handleCalculateTravel
})
//==========================================================================================================================================================