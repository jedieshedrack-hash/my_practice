/*students.push("esther") // adds "esther" to the end of the array
 students.unshift("james") // adds "james" to the begining of the array
students.pop() // removes the last element from the array
// students.shift() // removes the first element from the array
// students.splice(2, 1) // removes 1 element at index 2
// students.splice(1, 0, "jane") // adds "jane" at index 1 without removing any element
// */

//map method
let students = ["sar" , "samad" , "godwin" , "mohh"]
console.log(students[0])
console.log(students.length)
students[3] = "Effiong"
console.log(students)

//adding elements to an array
students.push("ada")
console.log(students)

students.unshift("sheddy")
console.log(students)

//removing elements
students.pop()
console.log(students)

students.shift()
console.log(students)

//includes and indexof
console.log(students.includes("esther"))
console.log(students.indexOf("ada"))

//reverse, sort, splice, slice
students.reverse()
console.log("this is reversed: ",students)
students.sort()
console.log("this is sorted: ", students)

console.log("this is slice method: ", students.slice(1, 3)) // returns a new array with the sliced element
console.log("this is the splice method: ", students.splice(1, 2, "sheddy", "kiddo")) // removes the element from the array and return them

                      
                        //HIGHER ORDER ARRAY METHOD
//map, filter, foreach, find, findindex, some, every

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const doubleNumbers = numbers.map((num)=> num * 2)
console.log(doubleNumbers)

const marketList = ["rice ", "beans ", "garri "]
const addedPrefix = marketList.map((item)=> "I will buy; " + item)
console.log(addedPrefix)

//filter Method
const evenNumbers = numbers.filter((num) => num % 2 === 0)
console.log(evenNumbers)

const complexion = ["dark", "fair", "medium", "dark", "fair"]
const darkComplexion = complexion.filter((color)=> color === "dark")
console.log(darkComplexion)

//find method
const findFirstDark = complexion.find((first) => first === "caramel")
console.log(findFirstDark)

const findIndexofDark = complexion.findIndex((index) => index === "dark")
console.log(findIndexofDark)

//reduce method
const nums = [700, 300, 500, 1000, 2000]
const sum = nums.reduce((accumulator, currentValue) => accumulator - currentValue, 0)
console.log(sum) 