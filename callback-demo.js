let greet=function(nameOfUser,typeOfOperation){
    let message= "Hello "+nameOfUser;

    if(typeOfOperation==="loginFirst"){
        console.log(message, "- Please login first")
    }
    else if(typeOfOperation==="loginSuccess"){
        console.log(message, "- login successful")
    } 
    else if(typeOfOperation==="logoutSuccess"){
        console.log(message,"- logout successful")
    }
    else if(typeOfOperation==="paymentSuccess"){
         console.log(message,"- payment processed successfully")
    }
    else{
        console.log(message)
    }
}

//call
//greet("Ravi","paymentSuccess")







//refined greet function
let greet1=function(nameOfUser,action){
     let message= "Hello "+nameOfUser;
     action(message)
}


//call
greet1("Ravi",function(msg){
    console.log(msg,"- please login first")
})

greet1("Ravi",function(msg){
    console.log(msg,"-  login success")
})
greet1("Ravi",function(msg){
    console.log(msg,"- logout successful")
})

greet1("Ravi",function(msg){
    console.log(msg,"- Order delived")
})

greet1("Ravi",function(msg){
    console.log(msg,"- Payment success")
})


