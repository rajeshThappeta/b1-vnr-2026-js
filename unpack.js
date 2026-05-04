//Unpacking(Destructuring)

let arr = [10, 20, 30];
//unpack

let [a, b, c] = arr;
console.log(a);
console.log(b);
console.log(c);
// console.log(arr[0])
// console.log(arr[1])
// console.log(arr[2])

let user = {
  uid: 100,
  name: "john",
  age: 21,
  address:{
    city:"hyderabad"
  }
};

console.log(user.address.city)
//user.uid,user.name,user.age
let { uid, name, age,address:{city} } = user;
console.log(uid);
console.log(name);
console.log(age);
console.log(city)




