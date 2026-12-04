

let searchinngByid= document.getElementById("container");
console.log(searchinngByid.innerText);

//seraching by class and class also converting into array..

/*let searchingByclass=document.getElementsByClassName("container2");
console.log(searchingByclass[0].innerText);*/
let searchingByclass=Array.from(document.getElementsByClassName("container2"));
searchingByclass[0].style.color="green";
searchingByclass[0].style.display="flex";
searchingByclass[0].style.justifyContent="center";
console.log(searchingByclass[0].innerText);

//SearchingByTagName and also converting into array..
let searchingElementByTag=Array.from(document.getElementsByTagName("p"));
//console.log(searchingElementByTag)
console.log(searchingElementByTag[0].innerText);

let searchingElementBytag=document.getElementsByTagName("h4");
console.log(searchingElementBytag[0].innerText);

//SearchingelementByName..
let searachingbyName=document.getElementsByName("Name");
console.log(searachingbyName);


let Query=(document.querySelector("#para").innerText="This is the query Selector");
console.log(Query);




//CreatingElement

let newCreate=document.createElement("p");
newCreate.innerText="This is the new created Element";
newCreate.style.backgroundColor="Red";
newCreate.style.color="white";
document.body.appendChild(newCreate);


//new create and added some parent element.
let lists=document.getElementById("lists");
let newaddedItem=document.createElement("li");
newaddedItem.innerText="Surya";
lists.appendChild(newaddedItem);