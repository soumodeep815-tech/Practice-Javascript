
//Methods-->Methods are function that are properties of Object.

let User={
    name:"Soumodeep",
    vill:"Dharmapur",
    call: function(){
        console.log("Hello"+" "+User.name+" "+"Your OTP has been sent");
        
    }
}
User.call();

//Length Method-->
let User1="Soumodeep";
let length_item=User1.length;//For Numbering Length..
console.log(length_item);

for(let i=0; i<User1.length; i++){ //For Alphabet Count
    console.log(User1[i]);      
    
}

//Trim Method-->
//Used to hide white soace in string..

const User2=" Arnav  "
const Trim=User2.trim();
console.log(Trim);

//Concat Method-->
//Use to merge all data
var User3="Hello!!,";
var User4="World!";

let Merge=User3.concat(User4);
console.log(Merge);

//toUpperCase Method-->

//use to become capital alphabet
let name="soumodeep";
let Capital=name.toUpperCase();
console.log(Capital);

//toLowerCase -->
let name1="ARNAV GHOSH";
let small=name1.toLowerCase();
console.log(small);

//Replace
//1st app-->
let user="Hello!,All!";
let rplc=user.replace("All","Galaxy!")//replace only one
console.log(rplc);
//2nd app-->

let user1="Banana,Banana,Banana";
let rplc1=user1.replace("Banana","Orange");//When all data are same you write the same name 1st data will change only.
console.log(rplc1);

//3rd app-->
let user2="Banana,Banana,Banana";
let rplc2=user2.replace(/Banana/g,"Avocado"); //for all change
console.log(rplc2);




