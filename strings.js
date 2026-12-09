const herName = "EsTher"
console.log(herName.toLowerCase());//esther
console.log(herName.toUpperCase());//ESTHER 
function lowerMe(value){
    return value.toLowerCase();
}
console.log(lowerMe(herName));
const trimExample = "  hello world!  "; // "hello world!"
console.log(trimExample.trim()); // "hello world!"
console.log(trimExample.trimStart()); // "hello world!  "
console.log(trimExample.trimEnd()); // "  hello world!"


let fileName = "report_final_2024.pdf";

console.log(fileName.startsWith("report")); // true
console.log(fileName.startsWith("draft")); // false
console.log(fileName.endsWith(".pdf")); // true
console.log(fileName.endsWith(".docx")); // false

let ofname = " i'm a boy  ";
console.log(ofname.trimRight());
