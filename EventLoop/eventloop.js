
/*
console.log("start");//callstack

Promise.resolve().then(()=>{
    console.log("We are checking some data");//Micro Task
    
});
setTimeout(()=>{
    console.log("Request hasbeen process! Wait Some time");//Macro task
    
},5000)
console.log("You are able");//Callstack


//callstack
function a(){
    b()
    console.log("Coming from a");
    function b(){
        c ()
        console.log("Coming from b");
                                          //its a callback example lifo (last in first out) structure
    }
    function c(){
        console.log("Coming from c");  
        
    }
    
}
a();*/

//setTimeout

setTimeout(()=>{
    console.log("Please wait few second");
    
},2000);

 let timeout=setTimeout(()=>{
    console.log("wait  few second");
    
},5000)

clearTimeout(timeout); //when declare cleartime out settimeout automatically stoped


//setInterval
count=10;
setInterval(()=>{
    
  console.log("Running",count--);
  
},1000)



