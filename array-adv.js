//Test data

const orderAmounts = [250, 1200,500, 50,800, 1500];

const students = [
  { name: "Bhanu", marks: 28, subject: "Math" },
  { name: "Anita", marks: 76, subject: "Science" },
  { name: "Kiran", marks: 45, subject: "English" },
  { name: "Sneha", marks: 32, subject: "Math" },
  { name: "Arjun", marks: 90, subject: "Science" },
];



//find()
  // find the order amount  700
  let checkOrder=orderAmounts.find(element=>element===250)

  if(checkOrder===undefined){
    console.log("Order 700 is not available")
  }else{
    console.log(checkOrder)
  }

  //find student who got marks 32
  let std=students.find(stdObj=>stdObj.marks===123)
  console.log(std)


  //findIndex()
   let checkOrder=orderAmounts.findIndex(element=>element===250)


   // find() returns element if it found, otherwise returns undefined
   // findIndex() returns index of element if it found, otherwise returns -1


//reduce()

// Find total marks of all students
  let totalMarks=students.reduce((total,stdObj)=>total+stdObj.marks,0)
    //                              0             0+ 28
    //                              28            28+76
    //     
    
    console.log("Total marks :",totalMarks)
// Find average marks of class
  let average=totalMarks/students.length  







// Find the sum of orders
let sumOfOrders=orderAmounts.reduce((sum,order)=>sum+order)
console.log("Sum of orders :",sumOfOrders)

// FInd the smallest order amount
//[250, 1200,500, 50,800, 1500]
let smallestOrder=orderAmounts.reduce((small,order)=>small<order?small:order)
          //                            250   1200       250
          //                            250    500       250
          //                            250    50         50
          //                            50     800        50
          //                            50     1500      50
          //                            50    
console.log("Small order :",smallestOrder)

// Find the big order amount
let biggestOrder=orderAmounts.reduce((big,order)=>big>order?big:order)
console.log("Biggest order :",biggestOrder)











 
  let test=[100,30,50,20]

  let sum=test.reduce((accumulator,element)=>accumulator+element)
               //          100        30         100+30=130  
               //          130        50         130+50=180
               //          180        20         180+20=200
               //`         200
        //console.log(sum)

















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
//console.log(newStudents)









