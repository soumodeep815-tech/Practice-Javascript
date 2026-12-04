
//API-->Api Communicating with server and Browseer.
//API-->Application Programming Interface.It like a menue in resturant.
//WeBApI-->HTTP
//Browser API-->DOM,FETCH

//How Web API Works?
//Frontend makes a request to the API and API process it on the server and return a response.

/*
fetch("https://dummyjson.com/posts").then((res)=>{
    return  res.json()
}).then((data)=>{
    console.log("ALL data is here:",data);
    
}).catch((err)=>{
    console.log("Error FindOut",err);
    
})
*/
//Polling-->checking live score in every x second

setInterval(()=>{
 fetch("https://api.cricapi.com/v1/currentMatches?apikey=deaaa03d-0591-4c15-91db-9fe911f339e3&offset=0").then((res)=>{
    return res.json();
 }).then((data)=>{
    console.log("Score:",data);
    
 }).catch((err)=>{
    console.log("Error Found",err);
    
 })
},5000)