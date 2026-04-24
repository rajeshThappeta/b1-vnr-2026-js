

let user={
    id:100,
    name:"ravi",
    age:21
}

//get all kets
console.log(Object.keys(user))
//get all values
console.log(Object.values(user))

//length of object
console.log(Object.keys(user).length)


//object - datatype
//Object - Utility

Object.values(user)// [100,ravi,21].length=3



let test={
    a:10,
    b:20,
    child:{
        c:40,
        d:50
    }
}


console.log(Object.keys(test))
console.log(Object.values(test))

console.log(Object.keys(test.child))


let test1={
    a:10,
    b:20,
    a:30
}
//{ a:30,b:20}
console.log(Object.keys(test1))