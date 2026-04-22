// Create copy of Primitives(number, string, boolean)

    let data=100
    //create copy
    let copyData=data
    // console.log("data is ",data)
    // console.log("copy data is ",copyData)
    //check
    data=1234;
    // console.log("data is ",data)
    // console.log("copy data is ",copyData)


// Create copy of objects(object,array and function)
    let user={ name:'ravi'}
    //create copy of User
    //let copyUser=user  wrong
    let copyUser={...user}//spread operator
    // console.log("user :",user)
    // console.log("copy user :",copyUser)
    //check
    user.name="bhanu"
    // console.log("user :",user) // { name :'bhanu'}
    // console.log("copy user :",copyUser)// { name :'ravi'}






//Safe update of an object
let person={
    pid:100,
    name:"vikas",
    companyName:"CTS"
}

//update(unsafe)
//person.companyName="Wipro"

console.log(person)

//update (safe)
let newPerson={...person,companyName:"Wipro"}// {pid:100,name:'vikas',companyName:"CTS",companyName:"Wipro" }
console.log(newPerson)


//Array
let arr=[1,2,3,4]
//update(unsafe)
//arr.push(100)
//console.log(arr)

//update(safe)
let newArr=[...arr,100]

console.log(arr)
console.log(newArr)



let test={ a:10, b:20, a:30}
// value of a ---> 10
// value of b --->20

//value of a ----> 30