

/*map()--->Map is ahigher order function that transforms every data in a collecton and return a new collection
 of exact same length without changing old data*/
//its a return key;
let number=[1,2,3,4,5];
let counting=number.map((elm)=>{
    return elm*2
})
console.log(counting);

let Price=[500,700,200,800]
let include_tax_price=Price.map((elm)=>{         //In map alwys use return keyword
    return elm*1.18;
})
console.log(include_tax_price);

const user=[
    "Soumodeep","Arita","Vikash"
]
let length_count=user.map((elm)=>{
    return elm.length;
})
console.log(length_count);

