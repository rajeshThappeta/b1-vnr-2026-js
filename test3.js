let emp={
    name:"vasu",
    salary:20000
}

console.log(emp.name)//vasu
console.log(emp.salary)// 20000
//Optional chaining
console.log(emp.skills?.length??"Skills not found")//undefined.length