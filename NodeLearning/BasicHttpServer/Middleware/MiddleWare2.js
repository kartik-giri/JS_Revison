const express = require('express');
const app = express();

/*
The middleware is the special function which have the accces to req, res object and can modify the re, res obje , run th enext middleware in the cycle and execute any code and terminate the req res cycle.
*/
app.use(express.json()); //express.json()-> returns a functions which is passed as argument. And it parses the json to javascript object.

let count =0;

const reqIncrementMiddleWare = (req,res,next)=>{
 count +=1;
 console.log(`Total requests are = ${count}`);
 next();
}

const loggerMiddleware = (req,res,next)=>{
    console.log(`Method name = ${req.method}`)
    console.log(`Host is  = ${req.hostname}`)
    console.log(`Route is = ${req.url}`)
    console.log(`Time stamp req is called = ${new Date()}`)
    next();
}
//Route speific middleware.
app.get("/admin", loggerMiddleware, function(req, res) {
res.json({
    result : `Total request are = ${count}`
})
});

app.use(reqIncrementMiddleWare, loggerMiddleware);

app.post("/sum", function(req, res) {
let a = parseInt(req.body.a);
let b = parseInt(req.body.b);
let result = a+b;
res.json({result});
});

app.get("/sub/:a/:b", function(req, res) {
let a = parseInt(req.params.a);
let b = parseInt(req.params.b);
let result = a-b;
res.json({result});
});

app.get("/mul/:a/:b", function(req, res) {
let a = parseInt(req.params.a);
let b = parseInt(req.params.b);
let result = a*b;
res.json({result});
});

app.get("/div/:a/:b", function(req, res) {
let a = parseInt(req.params.a);
let b = parseInt(req.params.b);
let result = a/b;
res.json({result});
});

app.listen(3001);