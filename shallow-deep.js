let emp = {
  name: "ravi",
  age: 21,
  jobDescription: {
    companyName: "CTS",
    exp: 5,
  }
};


// Create copy of emp
   // let copyEmp={...emp} //shallow copy
    //deep copy
    let copyEmp=structuredClone(emp)
    //check
    emp.name="bhanu"
    emp.jobDescription.companyName="Wipro"

    console.log("emp :",emp)
    console.log("copyEmp",copyEmp)