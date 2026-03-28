


console.log("Sum of First N Natural numbers");

let sum=0
for (let i=0;i<=25;i++){
    sum=sum+i
}
console.log(`The sum of First N Natural numbers is` ,sum);

console.log("Sum of N Natural numbers");
let S1 = 25;
let E = 50;
let temp = 0;

for (let i = S1; i <= E; i++) {
    temp = temp + i;
}





console.log('Nine table');
for(let i=0;i<=10;i++){
    console.log(`9 * ${i} = ${9 * i}`);
}



console.log('Arithmetic Operations')
 
let S = 34
let P = 78
while (S !== 0 && P !== 0) {
  let I = S + P
  console.log(`Addition: ${I}`)
  let W = S - P
  console.log(`Subtraction: ${W}`)
  let M = S * P
  console.log(`Multiplication: ${M}`)
  let D = S / P
  console.log(`Division: ${D}`)
 
  break
}

 
 
 
let year = 2000;
let i = year;
 
while (i <= year) {
    if ((i % 4 === 0 && i % 100 !== 0) || (i % 400 === 0)) {
        console.log(i + ' is a Leap Year');
    } else {
        console.log(i + ' is NOT a Leap Year');
    }
    i++;
}

