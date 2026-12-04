//Foreach-->In programming forEach is a loop or itreate method that runs block of code.
//Approach1
let User=["Soumo","Arghya","Deep","Vishnu"]
User.forEach((name,index)=>{
    console.log(`${index}: Hello ${name}`);
    
})

//Approach2
let user1=["Bikash","Paritosh","Deepak"];
user1.forEach((name=>{
    console.log(`Welcome ${name}`);
    
}))