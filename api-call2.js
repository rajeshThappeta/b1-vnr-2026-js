console.log("Making API req");

function getData() {
  fetch("https://api.nationalize.io/?name=nathaniel")
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => error);
}

//getData()

// async & await (consume the promise)
async function getData1() {
  try {
    let response = await fetch("https://api.nationalize.io/?name=nathaniel");
    let data = await response.json();
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

getData1();

// function findSum(a,b){
//     return a+b
// }

// console.log("sum is ",findSum(10,20))
