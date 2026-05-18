//question1
function delayedGreeting(){
    setTimeout(() => {
        console.log("Hi.How are you?");
    }, 2000);
}
delayedGreeting();


//question2
function delayedAddition(a,b){
    setTimeout(() => {
        console.log("sum:" , a+b);
    },4000);
}
delayedAddition(2,3);

//question3
function delayedAlert(msg,t){
    setTimeout(()=>{
        //  alert(msg); 
    },t);
}
delayedAlert("Hello World",2000);

//question 4
// const fakeFetch = (msg, shouldSucceed) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (shouldSucceed) {
//         resolve(`message from server: ${msg}`);
//       }
//       reject(`error from server: ${msg}`);
//     }, 3000);
//   });
// };

// fakeFetch("Hi", true)
// .then((data) => console.log(data))
// .catch((error) =>console.log(error));

//question 5
// const fakeFetch = (url) => {
// 	return new Promise((resolve, reject) => {
// 	  setTimeout(() => {
// 	    if (url === "https://example.com/api/itemlist") {
// 	      reject({
// 	        status: 404,
// 	        message: "Items list not found."
// 	      });
// 	    } else {
// 	      resolve({
// 	        status: 200,
// 	        data: {
// 	          message: "Success",
// 	          data: [
// 	            { itemName: "Bread", price: 30 },
// 	            { itemName: "Water Bottle", price: 50 },
// 	            { itemName: "Dairy Milk", price: 20 }
// 	          ]
// 	        }
// 	      });
// 	    }
// 	  }, 2000);
// 	});
// }

// Your Code here (Solution Given)
// const displayOutput = document.querySelector("#output"); // make sure to create a div element with id output.

// fakeFetch("https://example.com/api/itemlist")
//   .then((response) => console.log(response))
//   .catch((error) => {
//     if (error.status === 404) {
//       displayOutput.textContent =
//         "The data you are looking for, does not exist.";
//     }
//   });

// Output on the DOM should be: 
// The data you are looking for, does not exist.

//Question 6

// const fakeFetch = (url) => {
// 	return new Promise((resolve, reject) => {
// 	  setTimeout(() => {
// 	    if (url === "https://example.com/api/chat") {
// 	      reject({
// 	        status: 503,
// 	        message: "Service Unavailable"
// 	      });
// 	    } else {
// 	      resolve({
// 	        status: 200,
// 	        data: {
// 	          message: "Success"
// 	        }
// 	      });
// 	    }
// 	  }, 2000);
// 	});
// };

// Your Code here
// const displayOutput= document.querySelector("#output");

// fakeFetch("https://example.com/api/chat")
// .then((data) => console.log(data))
// .catch((error) => {
//   if(error.status === 503){
//     displayOutput.textContent="We are facing high demand at the moment. Please check back later in sometime.";
//   }
// })



// Output on the DOM should be: 
// We are facing high demand at the moment. Please check back later in sometime.

//Question 7

// const fakeFetch = (url) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (url === "https://example.com/api/itemlist") {
//         resolve({
//           status: 200,
//           message: "Success",
//           data: [
//             { itemName: "Bread", price: 30, quantity: 10 },
//             { itemName: "Water Bottle", price: 50, quantity: 50 },
//             { itemName: "Dairy Milk", price: 20, quantity: 30 }
//           ]
//         });
//       } else {
//         reject({
//           status: 404,
//           message: "Items list not found."
//         });
//       }
//     }, 2000);
//   });
// };

// Your Code here
// const displayOutput= document.querySelector("#output");

//  fakeFetch("https://example.com/api/itemlist")
// .then((data) => console.log(data))
// .catch((error) => {
//   if(error.status === 404){
//     displayOutput.textContent="We are facing high demand at the moment. Please check back later in sometime.";
//   }
// })




// Output on the DOM should be in the format, {itemName} -- INR {price} -- {quantity}:


//Question 8
// const fakeFetch = (url) => {
// 	return new Promise((resolve, reject) => {
// 	  setTimeout(() => {
// 	    if (url === "https://example.com/api/data") {
// 	      reject({
// 	        status: 500,
// 	        message: "Internal Server Error"
// 	      });
// 	    } else {
// 	      resolve({
// 	        status: 200,
// 	        data: {
// 	          message: "Success"
// 	        }
// 	      });
// 	    }
// 	  }, 2000);
// 	});
// };

// Your Code here
// const displayOutput= document.querySelector("#output");

//  fakeFetch("https://example.com/api/data")
// .then((data) => console.log(data))
// .catch((error) => {
//   if(error.status === 500){
//     displayOutput.textContent="Internal Server Error! The server crashed. Please try again in some time.";
//   }
// })

// Output on the DOM should be: 
// Internal Server Error! The server crashed. Please try again in some time.


//Question 9
// const fakeFetch = (url) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (url === "https://example.com/api/profile") {
//         reject({
//           status: 401,
//           message: "Unauthorized Access"
//         });
//       } else {
//         resolve({
//           status: 200,
//           data: {
//             message: "Success"
//           }
//         });
//       }
//     }, 2000);
//   });
// };

// Your Code here

// const displayOutput= document.querySelector("#output");

//  fakeFetch("https://example.com/api/profile")
// .then((data) => console.log(data))
// .catch((error) => {
//   if(error.status === 401){
//     displayOutput.textContent="Unauthorized Access! Looks like you are not logged in. Please login to see your profile data.";
//   }
// })



// Output on the DOM should be: 
// Unauthorized Access! Looks like you are not logged in. Please login to see your profile data.


//Question 10

const fakeFetch = (url) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === "https://example.com/api/profile/NC002") {
        resolve({
          status: 200,
          data: {
            message: "Success",
            data: { id: "NC002", name: "Roshan", institute: "neoG Camp" }
          }
        });
      } else {
        reject({
          status: 404,
          message: "Resource not found"
        });
      }
    }, 2000);
  });
};

// Your Code here

const displayOutput= document.querySelector("#output");

 fakeFetch("https://example.com/api/profile/NC002")
.then((data) => displayOutput.textContent="Welcome!, Roshan from neoG Camp")
.catch((error) => {
  if(error.status === 404){
    console.log(error);
  }
})



// Output on the DOM should be: Welcome!, Roshan from neoG Camp