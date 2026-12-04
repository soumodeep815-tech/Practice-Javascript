

//Promise-->Its represent a value that may be availabe now later or never.


/*create Promise
 let promise=new Promise((res,rej)=>{
    let success=true;
    setTimeout(()=>{
        if(success){
            res("Solved")
        }else {rej("Not Solved")}
    })
 }).then((res)=>{
    console.log("Succesfully",res);
    
 }).catch((rej)=>{
    console.log("Its Failed",rej);
    
 })
 //handling Promises--->

 function data(){
    return new Promise((res,rej)=>{
        const passing_marks=42;
setTimeout(()=>{
    if(passing_marks<=42){
   res("passed")
    }else{rej("Not passed")}
},2000)
    })
 }
 data().then((res)=>{
    console.log("Obviously You're",res);
    
 }).catch((rej)=>{
    console.log("You are ",rej);
    
 }).finally(()=>{
    console.log("Result Printed Successsfully");
    
 })

 function data1(){
    return new Promise ((res)=>{
        setInterval(()=>{
            res({name:"Soumodeep",Age:25})
        })
    })
 }
 data1().then((res)=>{
    console.log(res);
    
 }).catch((err)=>{
    console.log(err);
    
 }).finally(()=>{
    console.log("Printed Successfully");
    
 })

 //Promise allsettled

 let a1=Promise.resolve("Coming From a1 and its resolved");
 let a2=Promise.resolve("Coming from a2 and its resolved");
 let a3=Promise.reject("Coming from a3");
 let a4=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("Coming from a4");
        
    })
 })
 Promise.allSettled([a1,a2,a3,a4]).then((data)=>{
    console.log("Successfull!",data);
    
 }).catch((err)=>{
    console.log("Error:",err);
    
 }).finally(()=>{
    console.log("Data Shwing Successfully!");
    
 })

 //PromiseRace-->
 let p1=new Promise((res)=>{
    setTimeout(()=>{
  res({Name:"Soumodeep"})
    },1000)
 })
 let p2=new Promise((res)=>{
    setTimeout(()=>{
        res({Age:25})
    },2000)
 })
 Promise.race([p1,p2]).then((data)=>{
    console.log(data);
    
 })




 //Chaing promise with promise with then

 function fetchdata(data){
    return new Promise((res)=>{
        setTimeout(()=>{
  res("Step1: Fetched data")
        },3000)
    })
 }
 function transformdata(data){
   return new Promise((res)=>{
        res(`step2: Transformdata ${data}`)
    },5000)
 }
function finaldata(data){
   return new Promise((res)=>{
        res(`step3:Final Data ${data}`)
    },7000)
}
fetchdata().then((data)=>{
    console.log(data);
    return transformdata(data)
    
}).then((data)=>{
    console.log(data);
    return finaldata(data)
    
}).then((data)=>{
    console.log(data);
    
}).catch((err)=>{
    console.log("Error:",err);
    
}).finally(()=>{
    console.log("Data Printed");
    
})*/


//Promise.all()-->
//Accept an array of promises.
//Resolve promises when all promises are succeed.
//if one promise is reject then all promise are rejected.

let a1=Promise.resolve("Coming from a1 and resolved it");
//let a2=Promise.resolve("Coming from a2 and resolved it");
let a2=Promise.reject("Coming from a2 and resolved it");//when one item is reject then all item rejcted
let a3=Promise.resolve("Coming from a3 and resolved it");
let a4=new Promise((res,rej)=>{
   setTimeout(()=>{
      res("Coming from a4 and resolved it")
   },10000)
})
Promise.all([a1,a2,a3,a4]).then((data)=>{
   console.log("Successfull!",data);
   
}).catch((err)=>{
   console.log("Error Find",err);
   
}).finally(()=>{
   console.log("Printed Successfull");
   
})