// --> Lecture 1: Variables, Loops, Arrays, Data Types <--

// let varName;
// varName="I am a String variable";
// console.log(varName);

// for(let i=1; i<=20; i++){
//     if(i%3==0){
//         console.log("Fizz");
//     }else if(i%5==0){
//         console.log("Buzz");
//     }else{
//         console.log(i);
//     }
    
// }

// let arr=[1,2,3,4,5,6,7,8,9,10];
// console.log("arr:", arr);

// console.log("************");

// let words=["I","am","a","String","variable"];
// console.log("words:", words);

// console.log("************");

// arr.push(11);
// console.log("arr after push:", arr);

// console.log("************");

// arr.pop();
// console.log("arr after pop:", arr);

// console.log("************");

// arr.shift();
// console.log("arr after shift:", arr);

// console.log("************");

// arr.unshift(0);
// console.log("arr after unshift:", arr);

// arr.sort((a,b)=>b-a);
// console.log("arr after sort:", arr);

// console.log("************");

// --> Lecture 2: Loops, Variables, Data Types <--

// let i=0;
// let condition = i<3;
// while(condition){
//     console.log("loop iteration", i);
//     i++;
//     condition = i<3;
// }

// console.log("************");

// // decalatraion 
// let a;
// console.log("a:", a);

// //initialization
// a=10;
// console.log("a:", a);

// //numbers -> MAathematical operations
// console.log("number division:", 10/3);

// //strings
// let str="double quotes";
// let str1='single quotes';
// console.log("str:", str);
// console.log("str1:", str1);

// //arrays
// let arr=[10,20,30,40,50];
// console.log("2nd element of arr:", arr[1]);
// console.log("6th element of arr:", arr[5]);

// let value= null;
// console.log("value:", value);

/***
 * Functions in JavaScript
 * Functions with parameters
 * Functions with return values
 */



//Functions
// function firstFunction(){
//     console.log("I am a reusable block of code");
// }

// console.log("Before calling firstFunction");
// firstFunction();
// console.log("After calling firstFunction");


// function secondFunctionWithParameters(a,b){
//     console.log("a:", a);
//     console.log("b:", b);
// }

// console.log("Before calling secondFunctionWithParameters");
// secondFunctionWithParameters(10,20);
// console.log("After calling secondFunctionWithParameters");  



// function thirdFunctionWithReturnValue(num){
//     let isEven = num%2==0;
//     return isEven;
// }

// console.log("Before calling thirdFunctionWithReturnValue");
// let result=thirdFunctionWithReturnValue(10);
// console.log("result:", result);

// result=thirdFunctionWithReturnValue(11);
// console.log("result:", result);

// console.log("After calling thirdFunctionWithReturnValue");


// --> Lecture 3: Strings, Loops, Functions <--
/**
 * input through javascript prompt
 * pattern - 1
 *           1 2 
 *           1 2 3
 *           1 2 3 4
 *           1 2 3 4 5
 */

// let num=prompt("Enter your name");
// console.log(num);

// let n = prompt("Enter a number");
// for(let i=1; i<=n; i++){
//     let pattern="";
//     for(let j=1; j<=i; j++){
//         pattern+=j+" ";
//     }
//     console.log(pattern);
// }


// let str = "hello i am a string";
// let str1 = 'hello i am a string';
// console.log("str:", str);
// console.log("str1:", str1);

// // -->string concatenation
// let mystr = 1 + " " + 2 + " " + 3;
// console.log("mystr:", mystr);

// //template literals
// let temp =  `I am a template literal
//              I can have multiple lines
//              I can have variables like ${str}
//              I can have expressions like ${1+2+3}
//              `;
// console.log("temp:", temp);

// /*** concatenation in template literals */
// let name = "Akshay";
// let templ = `My name is: ${name}`;
// console.log(templ);


// let obj = " Hello, I am a string ";
// //let trimmed = obj.trim();
// console.log("trimmed:", obj.trim());

// //charAt
// let char = obj.trim().charAt(7);
// console.log("char:", char);


// //upercase and lowercase
// let upper = "Find places near sushant lok";
// console.log("upper:", upper.toUpperCase());
// console.log("lower:", upper.toLowerCase());

// //split and join
// let split = "I am a string with multiple words";
// console.log("split:", split.split(" "));

// console.log("join:", split.split(" ").join("-"));


//  -->Lecture 6: Get Element.html, Get Element by ID, Get Element by Class Name, 
//     Get Element by Tag Name, Query Selector, Query Selector All <--

let elem = document.querySelector(".info");
console.log("info",elem.textContent);

let elemsArr = document.querySelectorAll(".info");