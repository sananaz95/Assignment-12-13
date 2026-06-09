// && - AND Operator
// || - OR Operator

let age = 19;
let nationality = 'India';

if( age >= 18 || nationality === 'Pakistani'){
    alert('Can make CNIC.');
}else{
    alert("Can't make CNIC.");
 }

// Accept two integers (you can change these values or use prompt)
let num1 = parseInt(prompt("Enter first integer:"));
let num2 = parseInt(prompt("Enter second integer:"));

// Check if equal
if (num1 === num2) {
    console.log("Both numbers are equal.");
} else if (num1 > num2) {
    console.log("The larger number is: " + num1);
} else {
    console.log("The larger number is: " + num2);
}

///Problem 1

let num3 = Number(prompt("Enter a number."))
if(num3 > 10 && num < 20){
    document.writeln('Valid');
}else{
    document.writeln('Invalid');
}

///Problem 2
let num = Number(prompt("Enter a number."));
if(num < 0 || num > 100){
    document.writeln('out of range');
}else{
    document.writeln('within range');
}

////Problem 3//
let username = prompt("Enter your name");
let password = prompt("enter password");

let correctusername = "Maryam"
let correctpassword = "Maryam123"

if(username === correctusername && password === correctpassword){
    alert("login");
}
else{
    alert("invalid try again");
}

//Problem 4//

let day = prompt("Enter a day");
if (day === "Saturday" || day === "Sunday") {
  document.writeln("Weekend");
} else if (
  day === "Monday" ||
  day === "Tuesday" ||
  day === "Wednesday" ||
  day === "Thursday" ||
  day === "Friday"
) {
  document.writeln("Weekday");
} else {
  document.writeln("Ivalid Day");
}

let week = Number(prompt("enrter day 1-7"))
if (week ==6 || week==7 ){
    document.writeln("weekend");

}
else if ( day >=1 && day <=5 ){
    document.writeln("weekday");
}
else {
    document.writeln( "invalid input  try again");
}
//problem 5//
//level # 2//
let age1= prompt ("enter your age")
if (age1 >=18 && age1<=60){
    alert('a vote is eligible');

}
else{
    alert("cant't vote is eligible");
}