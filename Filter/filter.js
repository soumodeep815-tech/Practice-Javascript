//Filter-->Filter create a new array with result out put is hole result depend on condition.

let words=["Soumo","Arnav","Surya","Vishnu","Aritra"];

let specific_word=words.filter((elm)=>{
    if(elm.length===6){
        return true;
    } else false;
})
console.log(specific_word);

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
let below_60=name.filter((elm)=>{
    if(elm.marks<70){
        return true;
    }else false;
})
console.log(below_60);
