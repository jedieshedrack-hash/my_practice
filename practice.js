let students = ["clever ", "sheddy ", "akon"]
console.log(students.map + "welcome back")



let studentInfo = {
    class : "SS 2",
    department : " art",
    teacher : "Mr Ayo"
};
console.log(studentInfo);
//studentInfo.name = "sheddy";
students.sort()
console.log(students)
students.unshift("ebenezer", "godwin")
console.log(students)

const names = ["sheddy", "godwin", "ebenezer", "akon"]
const newNames = names.map((name) => "welcome back " + name)
console.log(newNames)


let closure = ["sheddy", "godwin", "ebenezer", "akon"]
closure.splice(0, 2)
console.log(closure)
closure.splice(0, 0, "sheddy", "Godwin")
console.log(closure);


const positions = {
    headBoy: "Oversees all positions",
    punctuality: "In charge of disciplinary activities"
};
console.log(positions)
positions.social = "in charge of all social activities"
console.log(positions)
//delete positions.headBoy
//console.log(positions)
const {headBoy, punchuality} = positions;


number = [1, 2, 3]
const addedNumbers = number.map((num) => num + 1)
console.log(addedNumbers)

let odd = [4, 5, 6]
const triOdd = odd.map (function(num){
    return num * 3
} )
console.log(triOdd)


let ages = [12, 18, 15, 22, 30, 16, 25]
const adults = ages.filter(function(age){
    return age >= 18
})
console.log(adults)



let prices = [500, 1200, 3000, 450, 2500,8000, 1500]
const affordableProducts = prices.filter(function(price){
    return price >= 1000 && price <= 3000
})
console.log(affordableProducts)


let student = ["james", "esther", "john", "Mary"]
const greetings = student.forEach(function(gre){
    console.log("welcome to class " +gre)
})


let numbers = [3, 5, 7, 9, 11]
const multiNumbers = numbers.map(function(multi){
    return multi * 4
})
console.log(multiNumbers)