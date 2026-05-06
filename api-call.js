// Interacting with files(read, write, append & delete)

// Database operation( create,read,update & delete)

// Make API req( get, post, put & delete)

console.log("making api req")

function getUsers(){
    //make API req
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response=>response.json())
    .then(data=>console.log(data))
    .catch(error=>console.log(error))
}

getUsers()


console.log("Other part of app")
console.log("Some Other part of app")