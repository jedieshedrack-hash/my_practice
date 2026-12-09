//let add = 2 + 3 -(4 + 5;
//console.log(add)
//let myName = "jedie shedrack"
//console.log(myName.length())
try {
    //code that migth fail goes here
    let result = 10/2;
    console.log(result);
    undefinedfunction(); //this will cause an error
    console.log("this line will not run");
}catch(error){ 
    //this runs only if something goes wrong
    console.log("an error occured " + error.message + error.name);
}

console.log("the program continues here")

try{

}catch{

}finally{
    console.log("loading complete")
};

function loadUserData(userId) {
    console.log("starting to load data...");
    try{
        if(userId < 0){
            throw new Error("userId must be greater than 0");
        }
        console.log("data loaded for user:" + userId);
    }catch(error){
        console.log("failed:" + error.message);
    }finally{
        console.log("loading complete. closing connection"); //allways runs
    }
}

//loadUseData(5);
loadUserData(-1)

function registerStudent(name, age){
    try{
        if(!name){
            throw new Error("name cannot be empty");
        }
        if (age < 16 || age > 60) {
            throw new Error(`age must be between 16 and 60. got: $(age)`);
        }console.log("student registered: " + name + ", Age: " + age);
    }catch(error) {
        console.log("registration failed: " + error.message);
    }
}

//registerStudent("bolla Okafor", 22); //stdent registered: bola okafor, age: 12
//registerStudent("", 22); //registration failed: name connot be empty
//registerStudent("kemi", 12) //registration failed: age must be 16 and 60