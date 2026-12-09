//example of an object
const obj = {
    name: 'sheddy',
    gender : 'male',
    age : 30,
    complexion : 'dark'
};

let phone = {

};

//adding props to an object

phone.color = 'black';
console.log(phone)

let student = {
    name : "godwin",
    regNo : "c8/001",
    course : "javascript",
    year : 2024
}
console.log(student)
student.gender = "male"
console.log(student)
student.course = "node.js"
console.log(student)
student.friends = ["john" , "joe" , "mohh"]
console.log(student)
delete student.year;
console.log(student)

let employee = {
    name : "tunde balogun",
    role : "frontend developer",
    salary : 450000,
    city : "lagos"
}
let hisName = employee.name;
let hisRole = employee.role;
let hisSalary = employee.salary;
let hisCity = employee.city;

const { name:userName, role: job, salary, city} = employee



let DNA = {
    gender : "XY",
    complexion : "dark"
}
let offspring = {
    ...DNA,
    name : "jedie shedrack",
    age : 30
}
console.log(offspring);

console.log(Object.keys(offspring));
console.log(Object.values(offspring));
console.log(Object.entries(offspring));