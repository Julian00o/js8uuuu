//обычная функция = function declaration
//function expression
//arrow function
//hosting = поднятие функций

//' ', " ", ` `

// function greet(name) {
// 	return ` Hello, ${name}`;
// }


// console.log(greet('Adilet'));


// const grid = function (name) {
// 	return ` Hello, ${name}`;
// }

// console.log(grid('Alibek'));


//-------------------------------------------------------------

// const arr = (name, age) =>
// 	{
// 	return `My age, ${name} My name ${age}`;
// }
// console.log(arr(22, 'Alibek'));


// function greet(name, age) {
// 	return ` Hello, Im ${name} My age ${age}`;
// }
// console.log(greet('Alibek', 22));


// const grid = function (name, age) {
// 	return ` Hello, Im ${name} My age ${age}`;
// }	
// console.log(grid('Alibek', 23));



// function isEven(num) {
// 	if (num % 2 === 0) {
// 		return `${num} - четное число`;
// 	} else {
// 		return `${num} - нечетное число`;
// 	}
// 	}

// const even = parseInt (prompt('Введите число'));
// alert(isEven(even));




// function isEven(num) {
// 	if (num >= 18) {
// 		return `${num} - Доступ разрешен`;
// 	} else {
// 		return `${num} - Доступ запрещен`;
// 	}
// 	}

// const even = parseInt (prompt('Введите свой возраст'));
// alert(isEven(even));

//-------------------------------------------------------------

const sumNum = (num1, num2) => {
	return alert (num1 + num2);
}

const num1 = +prompt('Введите первое число');
const num2 = +prompt('Введите второе число');
sumNum(num1, num2);


const sumOne = (numb1, numb2) => {
	return alert (numb1 - numb2);
}

const numb1 = +prompt('Введите первое число');
const numb2 = +prompt('Введите второе число');
sumOne(numb1, numb2);


const sumSing = (numbe1, numbe2) => {
	return alert (numbe1 * numbe2);
}

const numbe1 = +prompt('Введите первое число');
const numbe2 = +prompt('Введите второе число');
sumSing(numbe1, numbe2);


const sumSung = (number1, number2) => {
	return alert (number1 / number2);
}

const number1 = +prompt('Введите первое число');
const number2 = +prompt('Введите второе число');
sumSung(number1, number2);



//-------------------------------------------------------------


function isEven(num) {
	if (num === 76767676) {
		return `${num} - пароль верный`;
	}
	else {
		return `${num} - пароль не верный`;
	}
}

const even = parseInt (prompt('Введите пороль из 8 символов'));
alert(isEven(even));