//checking even and odd num
const checkEvenODD = prompt("enter number");
{
  if (checkEvenODD % 2 === 0) {
    console.log("the number :" + " is even");
  } else {
    console.log("its odd :" + " is odd");
  }
}
//checking for votting age
const checkVottingAge = prompt("enter your age");
{
  if (checkVottingAge >= 18) {
    console.log("is 18 and above and can vote");
  } else {
    console.log("under 18 and cannot vote");
  }
}
//comparing two numbers
const num1 = prompt("enter first number");
const num2 = prompt("enter second number");
{
  if (num1 > num2) {
    console.log(num1 + " is greater than  " + num2);
  } else {
    console.log(num2 + " is greater than " + num1);
  }
}
//checking grades
const checkingGrades = prompt(" enter your score");
{
  if (checkingGrades >= 90) {
    console.log("your grade is A");
  } else if (checkingGrades >= 80) {
    console.log("your grade is B");
  } else if (checkingGrades >= 70) {
    console.log("your grade is C");
  } else if (checkingGrades >= 60) {
    console.log("your grade C");
  } else {
    console.log("Failed");
  }
}

//checking number positive and negativ
const checkingNumberType = prompt("enter number");
{
  if (checkingNumberType >= 0) {
    console.log(" number is positive ");
  } else if (checkingNumberType < 0) {
    console.log("number is negative");
  } else {
    console.log("number is zero");
  }
}
//calculation
// const numberCalculation = prompt("enter number");
const numA = prompt("enter  numA");
const operator = prompt("+,-,*,/");
const numB = prompt("enter numB");
// const operator = prompt("+,-,*,/");
{
  if (operator === "+") {
    console.log(Number(numA) + Number(numB));
  } else if (operator === "-") {
    console.log(numA - numB);
  } else if (operator === "*") {
    console.log(numA * numB);
  } else if (operator === "/") {
    console.log(numA / numB);
  } else {
    console.log("unkmown operator");
  }
}
