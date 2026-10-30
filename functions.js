function greetings(){
    console.log("hello world")
}
greetings()

function welcome(name){
    console.log(`welcome to class MR and MRS ${name}`)
};
welcome('esther');


function add(){
    let x = 4;
    let y = 6;
    return x +y
}console.log(add());


function addition (x, y){
    return x + y
}console.log(addition(9, 10));


function ageCheck(age){
    return age >= 18
}
let estherAge = ageCheck(15)
console.log(estherAge);

function lottery(z){
    if(z===4){
        return "congratulations you have won the lottery"
    }else{
        return "sorry try again"
    }
}console.log(lottery(2));

//scoop
let score;
function gradingSystem(){
    if(score >= 90){
        return "passed"
    }else{
        return "failed"
    }
}
console.log(gradingSystem(95));

function deliveryFee(){
    let fee = 5000
    return fee
}
console.log(deliveryFee());

function studentScore(score){
    if(score >= 70 && score >= 100){
        return "A"
    }else if(score >= 50 && score <= 69){
        return "B"
    }else{
        return "F"
    }
}
console.log(studentScore(83))

const minus = (num) => {
    return num - 50
}
console.log(minus(75))


      //revise
      
      const typedPassword = (password) =>{
        let correctPassword = '5462';
        if(password.length < 4 && password.lenth >4){
            return "password must be four digits"
        }else if(password === correctPassword){
            return "login succesful"
        }else{
            return "wrong password, please try again"
        }
      }
      console.log(typedPassword(123));



function last(){
        return "welcome "
      }
      let studentName = ["sheddy" , "kiddo" , "ever"]
      for(let next = 0; next < studentName.length; next++)
        console.log(last() + studentName[next])