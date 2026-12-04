
//Event
let butn=document.getElementById("mybtn");
butn.onclick=()=> {
    alert ("Button has been clicked");
};


let image=document.getElementById("photo");
image.addEventListener("click",function(){
    alert("Hello ,Your image has been clicked")
});


let input=document.getElementById("inp");

input.addEventListener("change",function(){
    alert("You have changed " + input.value);
})

//keyup-->
let input1=document.getElementById("myinp");
input1.addEventListener("keyup",function(e){
let para=document.getElementById("para");
para.innerText=e.key;
})

//Submit-->

let formSubmit=document.getElementById("myfrm");
formSubmit.addEventListener("submit",function(e){
    e.preventDefault();
    alert("Form has been submitted")
})