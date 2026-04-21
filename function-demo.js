// let result1=findSum1(100,200)
// console.log(result1)


// Function declaration
    function findSum1(first,second){
        let sum=first+second;
        return sum
    }











// Function expression
    let findSum2=function(first,second){
        return first+second
    }





// Arrow function( Simplify function expression)
 let findSum3=(first,second)=> first+second


 //call
 let result3=findSum3(100,200)
console.log(result3)
    






// compare 2 elements
 // Function declaration
    function compare(a,b){
        if(a>b){
            return "a is big"
        }else if(a===b){
            return "Both equal"
        }else{
            return "b is big"
        }
    }

 // Function expression
    let compareValue=function(a,b){
        if(a>b){
            return "a is big"
        }else if(a===b){
            return "Both equal"
        }else{
            return "b is big"
        }
    }

 // Arrow function
 let compareValues=(a,b)=>{
        if(a>b){
            return "a is big"
        }else if(a===b){
            return "Both equal"
        }else{
            return "b is big"
        }
    }