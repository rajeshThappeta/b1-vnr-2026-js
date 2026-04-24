// Error handling
// What is Error?

try {
  let a = 10;
  //let b=20
  console.log(a);
  console.log(b);
} catch (err) {
  console.log(err.message);
}finally{
    console.log("finally block")
}


console.log("hello");
function test() {
  console.log("Hello User");
}
test();

/*try{
  
}catch(){
}
finally{}*/
