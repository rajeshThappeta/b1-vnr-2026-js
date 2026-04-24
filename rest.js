function findSum(...a) {
  // a param can take any no of args
  return a.reduce((sum, element) => sum + element);
}

//call
let sum=findSum(100, 200, 300);
console.log(sum)





// Welcome ,Ravi
// Welcome, Ananymous User

//default value parameter
function greet(name="Ananymous User"){
    console.log("Welcome ", name)
}

greet("Ravi")
greet()