//alwys come First one obey the rule...
let name=[
    {
        Name:"Soumo",
        Age:25,
        marks:56
    },
     {
        Name:"Arnav",
        Age:25,
        marks:59
    },
     {
        Name:"Aritra",
        Age:25,
        marks:65
    },
     {
        Name:"Somnath",
        Age:25,
        marks:85
    },
]
 /*let first_below=name.find((elm)=>{
    if(elm.marks<=60){
        return true;          //Its a find(),reult is only 1st 
    }else false;
 })
 console.log(first_below);*/

 let last_failed=name.findLast((elm)=>{
    if(elm.marks<=60){
        return true;     //Findlast result only last depend on rule
    }else false;
 })
 console.log(last_failed);


 //reverse
 let Num=[1,2,3,4,5,6,7,8,9];
 let reverse=Num.reverse();
 console.log(reverse);

 ////sort()-->
 //Its maintain Alphabatically order..

 let alphabate=["a","b","d","c","g","f","h"]
 let Alphabatically_order=alphabate.sort();
 console.log(Alphabatically_order);
 console.log(alphabate);
 
 //every--->It checks every element

 let Number1=[2,5,6,7,9,12];
 let is_all_Even=Number1.every((elm)=>{
  if(elm%2===0){
    return true;
  }else false;
 })
 console.log(is_all_Even);
 
 
 
 