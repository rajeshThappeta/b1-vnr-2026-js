//student promise to father about first rank
//father promise to som to gift a bike once he got first rank

console.log("Father promised son to gift bike if he get first rank");
console.log("awaiting for results.....");
// promise1
const rank = 3;
const firstRankPromise = new Promise((fulfill, reject) => {
  setTimeout(() => {
    if (rank === 1) {
      fulfill("got first rank");
    } else {
      reject("not first rank");
    }
  }, 5000);
});

// promise2
let result = "got first rank";
const bikeGiftPromise = new Promise((fulfill, reject) => {
  if (result === "got first rank") {
    fulfill("father gifted bike");
  } else {
    reject("No bike");
  }
});

//consuming the above two promises that depend on each other
function consumePrimises() {
  firstRankPromise
    .then((message) => {
      console.log(message);
      return bikeGiftPromise;
    })
    .then((message) => console.log(message))
    .catch((error) => console.log(error));
}

consumePrimises();



//Student applied for internship

//if selected->company send offer letter