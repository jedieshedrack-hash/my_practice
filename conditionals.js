//if/else
let age = 15
if(age >= 18){
    console.log('you can vote')
}else{
    console.log('you cannot vote')
};

//else/if
let gender = ''
if (gender === 'female'){
    console.log('you are female, use the ladies restroom')
}else if (gender === 'non binary'){
    console.log('use the non binary restroom')
}else{
    console.log('you are male, use the male restroom')
};

//loops
for (let i = 0; i < 10; i++){
    console.log(i)
};

let arrOfNames = ['james ', 'jane ', 'joe ', 'jim ', 'jes ', 'esther'];
for (let names = 0; names<arrOfNames.length; names++){
    console.log('techcrush', arrOfNames[names])
};

for (let x = 0; x < 36; x++){
    console.log(x * 2)
}

for(let x = 0; x <= 12; x++){
    console.log(x * 3)
}

//while loop
let loginAttempts = 0
while(loginAttempts <3){
    console.log(`attempt number ${loginAttempts}`)
    loginAttempts++
}

let scores = [20 , 12 , 25 , 15];
for(marks = 0; marks<scores.length; marks++){
    console.log(scores[marks] + 20)
}