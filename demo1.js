const express = require("express");

const app = express();

const bodyParser = require("body-parser");

app.use (bodyParser.urlencoded({extended:false}));

const PORT = 3000;

app.use("/addcourse",(req,res,next)=>
{
    res.send("<form action = '/course' method = 'POST'>"+
        "<input type = 'text' name = 'coursetitle' placeholder = 'course'>"+
        "<button type = submit>add course </button></form>");

});


app.post("/course", (req,res,next)=>{
     console.log(req.body);
     res.redirect("/");
});


app.get("/", (req,res,next)=>{
    res.send("<html><body><h2>home page</h2></body></html>");

});


app.listen(PORT,()=>{
    console.log("server started");
});
