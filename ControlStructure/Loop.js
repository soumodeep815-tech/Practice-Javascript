
//Loop-->Looop execute a block of code repeatedly until a specific condition become false.

//forloop-->for loop is a control structure who run the code repeatedly until condition is not fulfilled.

//Example of For loop
for(let i=1; i<7;i++){
    console.log(`Count ${i}`);
    
}

//For-in-->Its access only key of objects
var user={
    Name:"Soumodeep",
    Age:25,
    Vill:"Dharmapur"
}
for (var key in user){
    //console.log(key);
    
    console.log(`${key}:${user[key]}`);
    
}

//for-of-->Access only value of array
var user=["Soumo","Susmit","Arnav"]

for(var value of user){
    console.log(value);
    
}

//While Loop-- while loop used when you don't now how many time looop will be run.