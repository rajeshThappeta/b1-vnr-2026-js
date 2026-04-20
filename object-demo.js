let student = {
  sno: 100,
  name: "ravi",
  marks: [90, 67, 45],
  address: {
    street: "KPHB",
    pincode: 50085,
  },
  getAverageMarks: function () {
    //calculate the average marks
    let sum = 0;
    for (let m of this.marks) {
      sum = sum + m;
    }
    let average = sum / this.marks.length;
    return average;
  },
};


console.log(student.sno)
console.log(student.getAverageMarks())

console.log(student.address.street)
console.log(student.performance)







let avg=student.getAverageMarks()
console.log(avg)



let employee={
    eid:120,
    name:"bhanu",
    mobile:9999999,
    designation:"developer",
    skills:["react","node",'MongoDB'],
    basic:50000,
    getSalary:function(){
        //find salary
        //salary=basic+HRA+DA
        let hra=10/100*this.basic;
        let da=20/100*this.basic;
        let salary=this.basic+hra+da
        return salary
    }
}



console.log(employee.skills[1])

for(let skill of employee.skills){

}