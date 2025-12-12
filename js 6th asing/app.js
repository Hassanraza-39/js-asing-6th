
alert("Welcome!");
alert("Hello Hassan!");



let name = "Hassan";
let city = "Lahore";
alert(name);
alert(city);



let age = 15;
let marks = 49;
alert(age);
alert(marks);



let userName = "Ali";
let user_age = 14;
let $score = 90;

// Illegal examples (error denge)
// let 1name = "Hassan";
// let user-name = "Ali";
// let var = 10;



let a = 10;
let b = 5;

let add = a + b;
let sub = a - b;
let mul = a * b;
let div = a / b;

alert(add);
alert(sub);
alert(mul);
alert(div);



let x = 10;

let remainder = x % 3;  
x++; 
x--; 

alert(remainder);
alert(x);



let result = (5 + 3) * 2;
alert(result); 



let first = "Hassan";
let last = "Raza";
let fullName = first + " " + last;

alert(fullName);



let userName2 = prompt("Apna naam likho:");
alert("Welcome " + userName2 + "!");



let age2 = 18;
if (age2 >= 18) {
  alert("You are adult");
}



let c = 10;
let d = 20;

alert(c > d);
alert(c < d);
alert(c == 10);
alert(d != 10);



let score = 80;

if (score >= 80) {
  alert("A grade");
} else if (score >= 60) {
  alert("B grade");
} else {
  alert("Fail");
}



let age3 = 15;
let city2 = "Lahore";

if (age3 >= 15 && city2 === "Lahore") {
  alert("Allowed");
}

if (age3 < 15 || city2 === "Karachi") {
  alert("One condition true");
}



let age4 = 18;
let country = "Pakistan";

if (country === "Pakistan") {
  if (age4 >= 18) {
    alert("You can apply for CNIC");
  }
}



let fruits = ["Apple", "Mango", "Banana"];

alert(fruits[0]); 
alert(fruits[1]); 

fruits.push("Orange"); 
alert(fruits);

fruits.pop(); 
alert(fruits);


let fruits = ["Apple", "Mango", "Banana"];


fruits.push("Orange");  
fruits.unshift("Grapes"); 


fruits.pop();     
fruits.shift();   

alert(fruits);



let items = ["A", "B", "C", "D", "E"];


items.splice(2, 1, "X");   


let newItems = items.slice(1, 3); 

alert(items);
alert(ne



