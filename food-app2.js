function orderFood(nameOfUser, amount, isPremium) {
  console.log("Welcome ", nameOfUser);
  //check amount
  if (amount <= 0) {
    console.log("Invalid order");
  } else {
    //amount >500 or premium user
    if (amount > 500 || isPremium == true) {
      console.log("You get free delivery");
    } else {
      console.log("Delivery charges will be added");
    }
    console.log("ORDER PLACED");
  }
}

//Users list
let users = [
  {
    name: "ravi",
    amount: 2000,
    isPremium: true,
  },
  {
    name: "Vikas",
    amount: 200,
    isPremium: true,
  },
  {
    name: "Manasa",
    amount: 100,
    isPremium: false,
  },
  {
    name: "Bhanu",
    amount: 1000,
    isPremium: true,
  },
];


//Iterate the users list
for(let userObj of users){
  //call orderFood() for each user
  orderFood(userObj.name,userObj.amount,userObj.isPremium)
}

// // //user1
// orderFood("ravi", 2000, true);
// // //user2
// orderFood("vikas", 100, true);
// // //user3
// orderFood("manasa", 200, false)
// // //user4
// orderFood("manasa", 200, false)
// // //user5
// orderFood("manasa", 200, false)


