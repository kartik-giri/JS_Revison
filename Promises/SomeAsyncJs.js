const fs = require("fs"); ///Just importing files like we do in soliditty by import keyword.

//fucntion to read file.
console.log("synchronus I/O tasks");
let fileContant = fs.readFileSync("greet.txt", "utf-8"); //it takes files location and and output format.
console.log(fileContant)



let wishFileContent = fs.readFileSync("wish.txt", "utf-8");
console.log(wishFileContent);

// But what if made the reading of file operation wait some time.

let fileResult =0;

let fileContantAsync = setTimeout(() => {
    fileResult = fs.readFileSync("greet.txt", "utf-8"); 
}, 1000);

console.log(fileResult) //It prints 0 cause it's execution is completed before async function.



//Function as function arguments.

function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function subtract(a, b) {
  return a - b;
}

function divide(a, b) {
  return a / b;
}

function doOperation(a, b, op) {
  return op(a, b)
}
console.log(doOperation(1, 2, sum))

//But How to made I/O tasks efficiant in that case we can use js asynchronus nature. But to know that task is done we will use callback functions.

let read=(err,data)=>{
    if(err){
        console.log("Error is", err);
    }else{
        console.log("Returned data is", data);
    }
}

fs.readFile("greet.txt", "utf-8", read);

fs.readFile("wish.txt", "utf-8", read);

console.log("Asynchronus I/O tasks");



const promisedTimeout = (ms)=>{
  return new Promise((resolve, reject)=>{
    return setTimeout(resolve,ms)
  })
}

const promisedObj = promisedTimeout(5000);
promisedObj.then(()=>{
  console.log("Excuted after 5 sec")
})

// Callback hell

setTimeout(()=>{
  console.log("hi"),
  setTimeout(()=>{
    console.log("hello")
  },3000)
}, 1000)

//Solution Callback hell
const callBackHellFunc = (greeting, ms)=>{
  return new Promise((resolve, reject)=>{
    return setTimeout( ()=>{
      resolve(greeting);
    }, ms)
  })
}

const callbackObj = callBackHellFunc("hi", 1000);
callBackHellFunc("hi", 1000).then((greeting)=>{
  console.log(greeting);
  return callBackHellFunc("hello", 3000)
}).then((greeting)=>{
  console.log(greeting)
})


// Synchronous programming
// Instructions execute sequentially. Each instruction must finish before the next instruction starts.

// Asynchronous programming
// Some operations can start and complete in the background without blocking the JavaScript event loop.

/*
Now, what does async/await do?
This is where your actual confusion lies.

Consider this code:
async function getData() {
    console.log("1");

    const response = await fetch("https://api.example.com/users");

    console.log("2");

    console.log("3");
}

getData();

console.log("4");


Let's understand the execution.
Execution flow
1. Print 1
   
   The function starts executing.
2. Start fetch request
   
   JavaScript initiates the HTTP request.
3. Encounter await
   
   The function pauses here and suspends its execution until the Promise settles.
4. Print 4
   
   JavaScript continues executing the code outside getData().
5. Fetch request completes
   
   The paused function can now resume.
6. Print 2 and 3
   
   The remaining statements inside getData() execute.
*/

//await pauses the execution of the current async function, NOT the entire JavaScript program.