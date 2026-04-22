//Test data

const orderAmounts = [250, 1200, 499, 800, 1500];

const students = [
  { name: "Bhanu", marks: 28, subject: "Math" },
  { name: "Anita", marks: 76, subject: "Science" },
  { name: "Kiran", marks: 45, subject: "English" },
  { name: "Sneha", marks: 32, subject: "Math" },
  { name: "Arjun", marks: 90, subject: "Science" },
];



//FILTER(selection)
// Find all orders beween 200 and 1200 ---> [250,499,800]
let result1=orderAmounts.filter(v=>v>200 && v<1200)
//console.log(result1)

//Get all students who passed (marks >= 35)
let passedStudents=students.filter(stdObj=>stdObj.marks>=35)
//console.log(passedStudents)

//Get all students who failed
let failedStudents=students.filter(stdObj=>stdObj.marks<35)
//console.log(failedStudents)

//Get students who belong to Math subject
let mathStudents=students.filter(stdObj=>stdObj.subject==='Math')
//console.log(mathStudents)



//MAP(Read values or change value)
// Give Rs 100 discount on each order
let discountOrders=orderAmounts.map(v=>v-100)
//console.log(discountOrders)

// Give 100 discount for the orders above 500
let limitedDiscount=orderAmounts.map(v=>{
  if(v>500){
    return v-100
  }else{
    return v
  }
})

//console.log(limitedDiscount)



//Get only student names  ---> ['ravi',......]
let names=students.map(stdObj=>stdObj.name)
//console.log(names)

//Add 5 grace marks to every student //[ {},{}]
let newStudents=students.map(stdObj=>{
  return {...stdObj,marks:stdObj.marks+5}
})
console.log(newStudents)








//REDUCE
//Find total marks of all students

//Find average marks of class
