//data
let nameOfUser1="Ravi"
let amount1=200
let isPremium1= true


console.log("Welcome ", nameOfUser1)

//check amount
if(amount1<=0){
    console.log("Invalid order")
}else{
    //amount >500 or premium user
    if(amount1>500 || isPremium1==true){
        console.log("You get free delivery")
    }else{
        console.log("Delivery charges will be added")
    }
    console.log("ORDER PLACED")
}




//data
let nameOfUser2="Manasa"
let amount2=100
let isPremium2= false


console.log("Welcome ", nameOfUser2)

//check amount
if(amount2<=0){
    console.log("Invalid order")
}else{
    //amount >500 or premium user
    if(amount2>500 || isPremium2==true){
        console.log("You get free delivery")
    }else{
        console.log("Delivery charges will be added")
    }
    console.log("ORDER PLACED")
}



//data
let nameOfUser3="Kiran"
let amount3=100
let isPremium3= false


console.log("Welcome ", nameOfUser3)

//check amount
if(amount3<=0){
    console.log("Invalid order")
}else{
    //amount >500 or premium user
    if(amount3>500 || isPremium3==true){
        console.log("You get free delivery")
    }else{
        console.log("Delivery charges will be added")
    }
    console.log("ORDER PLACED")
}


//DRY - Do not Repeat Yourself
// Reusability


// "100"--Number("100")    ----> 100
// "[1,2,3]"-- -->  [1,2,3]