//Array Length-->

let arr=[5,6,7,8,2,3,7,6,5,5,6,5,6,5,654]
let length=arr.length;
console.log(length);

//Array join
let user=["Hello","Deep"];
let join=user.join(" ");
let join1=user.join("-");
let join2=user.join();//Default
console.log(join);
console.log(join1);
console.log(join2);

//Array pop();
let User=["Soumo","Deep","Arghya","Pratap","Arnav"];
let last_delete=User.pop();
console.log(last_delete);
console.log(User);
//Array push()-->
let User1=["Soumo","Deep","Arghya","Pratap","Arnav"];
let last_adding=User1.push("Bikash");
console.log(last_adding);
console.log(User1);

//Array Shift-->
let User2=["Soumo","Deep","Arghya","Pratap","Arnav"];

let remove_1st=User2.shift();
console.log(remove_1st);
console.log(User2);

//Array unshift-->
let User3=["Soumo","Deep","Arghya","Pratap","Arnav"];
let ading_1st=User3.unshift("Rohit");
console.log(ading_1st);
console.log(User3);

//Array delete
let User4=["Soumo","Deep","Arghya","Pratap","Arnav"];
let delete_item=delete User4[2];
console.log(delete_item);
console.log(User4);
//Array Concat-->
let a1=[ 'a' ,'b' ,'c' ,'d' ,'e'];
let b1=['f' ,'g' ,'h' ,'i'];
let c=['j' ,'k' ,'l' ,'m' ,'n'];
let merge=a1.concat(b1,c);
console.log(merge);

//Array Splice
let User5=["Soumo","Deep","Arghya","Pratap","Arnav"];
let splice=User5.splice(1,3);
console.log(splice);
console.log(User5);

















