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


//user1
orderFood("ravi",2000,true)
//user2
orderFood("vikas",100,true)
//user3
orderFood("manasa",200,false)