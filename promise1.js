// Student promise to parent that he can get first Rank

console.log("Exams Over...")
console.log("Student primise to parent that he can get first rank")
console.log("waiting for result......")


let studentPerformance=false

//Create promise(Student)
const studentPromise=new Promise((fulfilled,rejected)=>{
    setTimeout(() => {
        if(studentPerformance===true){
            fulfilled("Got first rank")
        }else{
            rejected("Failed to get first rank")
        }
    }, 10000);
})




//Consume promise(Parent)
function consumePromise(){
    studentPromise
    .then(message=>console.log(message))
    .catch(error=>console.log(error))
}


consumePromise()