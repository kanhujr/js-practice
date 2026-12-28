"use strict";

const { log } = require("node:console");

// const student = {
//   name: "Kanhu",
//   age: 27,

// greet: function () {
//   console.log("Hello World");
// },

//   greet() {
//     console.log("Hello,Kanhu");
//   },
// };

// student.greet();

/************************************************/
// Method accessing other methods
/************************************************/

// const calculator = {
//   a: 10,
//   b: 20,

//   add() {
//     return this.a + this.b;
//   },

//   multiply() {
//     return this.a * this.b;
//   },
//   showResults() {
//     console.log(this.add());
//     console.log(this.multiply());
//   },
// };

// calculator.showResults();

/**************************************************/
// Method can update object properties
/**************************************************/

// const bankAccount = {
//   owner: "Shiv",
//   balance: 1000,

//   deposit(amount) {
//     this.balance = this.balance + amount;
//   },
// };

// bankAccount.deposit(500);

// console.log(bankAccount.balance);

/*****************************************************/
// Coding Challenge
/****************************************************/
// const person = {
//   name: "Shiv",
//   address: {
//     city: "Kolkata",
//   },
// };

// const newPerson = structuredClone(person);
// newPerson.address.city = "Delhi";

// console.log(person.address["city"]);
// console.log(newPerson["address"].city);

/****************************************************/

// const calculateCourseFee = (monthlyFee, noOfMonth, discount) => {
//   const subTotal = monthlyFee * noOfMonth;
//   const discountAmount = (subTotal * discount) / 100;

//   const finalFee = subTotal - discountAmount;

//   return finalFee;
// };

// console.log(calculateCourseFee(2000, 3, 15));
