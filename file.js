console.log("Hello World")
console.log('Reverse of a number')

let A=1234
var temp=0
console.log('Original Number is:',A)
while(A>0){
let A1=A%10
temp=temp*10+A1
A=Math.floor(A/10)
}
console.log('Reversed Number is:',temp)


console.log('Reverse of a string')
let B='COGNINE'
var temp=' '
console.log('Original String is:',B)
for (let b of B){
temp = b + temp
}
console.log('Reverse String is:',temp)



console.log('Palindrome of a number')
var temp=0
let C=121
let C2=C
while(C>0){
    let C1=C%10
    temp=temp*10+C1
    C=Math.floor(C/10)
}
console.log(temp)
if (temp==C2){
    console.log('It is a palindrome')
}
else{
    console.log('It is not a palindrome')
}



console.log('Sum of digits ')
let E=6789
var temp=0
while (E>0){
    let E1=E%10
    temp=temp+E1
    E=Math.floor(E/10)
}
console.log(temp)

