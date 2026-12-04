

//Async---->Async marks a function that always return a promise
//awiat--> await pauses excution until a promise resolved;

/*async function data(){
    let res= await fetch("https://dummyjson.com/recipes");
    let datas=await res.json();
    console.log(datas);
    
}
data()


fetch("https://dummyjson.com/recipes").then((res)=>{
    return res.json();
}).then((data)=>{
    console.log("Successfull",data);
    
}).catch((err)=>{
    console.log("Error Found",err);
    
}).finally(()=>{
    console.log("All data are Printed");
    
})*/
//try an catch-->
async function data2(){
    try {
        let res=await fetch("https://dummyjson.com/posts");
        let datass=await res.json();
        console.log(datass);
        
        
    } catch (error) {
        console.log("Error to Load",error);
        
    }
}
data2();