//data
let nameOfUser=process.argv[2]
let amount=Number(process.argv[3])
let isPremium=Boolean(process.argv[4])
console.log(isPremium)

console.log("Welcome ", nameOfUser)

//check amount
if(amount<=0){
    console.log("Invalid order")
}else{
    //amount >500 or premium user
    if(amount>500 || isPremium==true){
        console.log("You get free delivery")
    }else{
        console.log("Delivery charges will be added")
    }
    console.log("ORDER PLACED")
}



// = assignment operator
// = =  equal to