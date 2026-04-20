let user={
    id:100,
    name:"ravi"
}

//Insert new property
    user.city="Hyderabad"
    user.skills=["react","angular"]
    user.address={ city:"Hyderabad"}
    user.getDetails=function(){
        console.log(this.id,this.name)
    }
//Delete a property
    delete user.id
//Update a property
    user.name="bhanu"


console.log(user)