// Template literal
let a=10,b=20,c=30;

console.log("a is ",a," b is ",b," and c is ",c)

console.log(`a is ${a}  b is ${b} and c is ${c}`)

// Class(multiple objects of same type)
class Student{
    sno;
    name;

    constructor(a,b){
        this.sno=a;
        this.name=b;
    }
}



// create studnet object of Student type
    let s1=new Student(10,"vikas")
    let s2=new Student(20,"manasa")
    let s3=new Student(30,"manoj")

    console.log(s1)
    console.log(s2)
    console.log(s3)


// create student obj(object literals)
    let std1={
        sno:10,
        name:"ravi"
    }

     let std2={
        sno:20,
        name:"vasu"
    }
     let std3={
        sno:11,
        name:"bhanu"
    }