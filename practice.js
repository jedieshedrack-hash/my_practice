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
console.log(closure)
