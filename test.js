function test(x){
   let result=x(10,20)
   console.log(result)
}


//sending an data/action as arg
test(function(a,b){
    return a+b
})

//Callback is a function that send as arg to another function