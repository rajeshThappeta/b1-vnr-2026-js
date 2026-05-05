// async operation
// return result
// they can deal with success / failure of an IO operation

//  I will call you in 10 mins (pending ---> fullfilled/rejected)
//  You will get first rank in this sem( pending ---> fullfilled/rejected)
//  I will send some money to you in next week (pending ----> fullfilled/rejected)

// Promise    pending-->fulfilled/rejected
// promise creator <------> Promise consumer

// A will call  B in 5 mins
let avaialabilityOfCall = false;

console.log("Person A promise to B to make call in 10 mins")
// Create a Promise
let callingPromiseObj = new Promise((fulfilled, rejected) => {
  setTimeout(() => {
    if (avaialabilityOfCall === true) {
      fulfilled("Hello B..how are you");
    } else {
      rejected("I will call you later");
    }
  }, 5000);
});

function consumePromise() {
  //consume the promise
  callingPromiseObj
    .then((message) => console.log("Inside then:", message))
    .catch((error) => console.log("Inside catch :", error));
}

consumePromise();
