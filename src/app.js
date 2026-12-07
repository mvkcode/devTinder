const express= require('express');
const app = express();
app.use("/test",(req,res)=>{
    console.log("request nodemonhandler method");
    res.send("request nodemon  handler method");
});
app.listen(3000, ()=>{
    console.log("Server is running successfully on port no 3000");
});