// let num = "46";
// console.log(typeof(num));
// let num2= Number(num);
// console.log(typeof(num2), num2);
// console.log(num == num2);
// console.log(35 === "35", 35 == "35");
// console.log(typeof undefined);
// let val = false;
// let val2 = Number(val);
// console.log(Number(val));
// console.log(typeof val2);

let bool = true;
console.log(Number(bool));
let num = Number(bool);
console.log(typeof num, num);
let bool2 = Boolean("");
let bool3 = Boolean("hello");
console.log(bool2, bool3);           // truthy and falsy values in javascript 
console.log(Number([]), Number([35]));
console.log(Boolean([]), Boolean([35,63]));
console.log(Boolean(""), Boolean("hi"));
console.log(Boolean(function(){}));

//truthy and falsy value checking in js

// if(function(){}) {
//     console.log("ture");
// }else {
//     console.log("false");
// };

if(Symbol()) {
    console.log("truth value");
}else {
    console.log("falsy value");
};
console.log(typeof(NaN), typeof(null));
// truthy values -> true, any non zero number(95,43, -35,-32), a non empty string("0", "hello", "false"), Objects([], {}, new Date()), Functions, Symbols
// falsy values -> false, 0 , -0, bigint 0, ""/''(empty string), null, undefined, NaN 