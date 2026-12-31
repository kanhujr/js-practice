"use strict";

// const myPromise = new Promise((resolve, reject) => {
//   const error = false;

//   if (!error) {
//     resolve("Yes, resolved the promise");
//   } else {
//     reject("NO. reject the promise");
//   }
// });

// const myNextPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("My next Promise also resolved");
//   }, 4000);
// });

// myNextPromise.then((value) => {
//   console.log(value);
// });

// myPromise.then((value) => {
//   console.log(value);
// });

// const myPromise = new Promise((resolve, reject) => {
//   const error = true;

//   if (!error) {
//     resolve("Yes , resolved the promise");
//   } else {
//     reject("no reject the promise");
//   }
// });

// const myNextPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("MY next promise also resolved");
//   }, 3000);
//   reject("Something went wrong");
// });

// myNextPromise
//   .then((value) => {
//     console.log(value);
//   })
//   .catch((err) => {
//     console.error("Second Promise : ", err.message);
//   });

// myPromise
//   .then((value) => {
//     console.log(value);
//   })
//   .catch((err) => {
//     console.error("First Promise : ", err.message);
//   });

// function orderPizza() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Pizza Delivered");
//     }, 3000);
//   });
// }

// async function eatPizza() {
//   console.log("Ordering PIzza");
//   const result = await orderPizza();
//   console.log(result);

//   console.log("Now eating PIzza");
// }

// eatPizza();

// function getUser() {
//   return Promise.reject(new Error("User not found"));
// }

// async function showUser() {
//   try {
//     const user = await getUser();
//     console.log(user);
//   } catch (error) {
//     console.log("Error: ", error.message);
//   }
// }

// showUser();

// getUser()
//   .then((user) => {
//     console.log(user);
//   })
//   .catch((error) => {
//     console.log(error.message);
//   });

// *********************************************
// 3. Your next coding task
// Write a small program using Promise.any().

// Requirements:
// 1. Create three Promises.
// 2. First Promise rejects.
// 3. Second Promise resolves with "Data received".
// 4. Third Promise resolves with "Backup data received".
// 5. Print the first successful result.

// const p1 = Promise.reject("Failed A");
// const p2 = new Promise((resolve) => {
//   resolve("Data Received");
// });
// const p3 = new Promise((resolve) => {
//   resolve("Backup Data received");
// });

// Promise.any([p1, p2, p3])
//   .then((value) => console.log(value))
//   .catch((error) => console.log(error.message));

// workflow function

// const getAllUserEmails = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users");
//   const jsonUserData = await response.json();

//   const userEmailArray = jsonUserData.map((user) => {
//     return user.email;
//   });
//   // console.log(jsonUserData);

//   // console.log(userEmailArray);

//   postToWebPage(userEmailArray);
// };

// const postToWebPage = (data) => {
//   console.log(data);
// };

// getAllUserEmails();

// ****************************************************

// const getUser = async () => {
//   const params = new URLSearchParams({
//     id: 3,
//   });

//   const response = await fetch(
//     `https://jsonplaceholder.typicode.com/posts?${params}`,
//   );

//   const userData = await response.json();
//   console.log(userData);
// };

// getUser();
// *********************************************************************
