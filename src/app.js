const express= require('express');
const app = express();
const{adminAuth}= require('./middlewares/auth');

//app.use("/test",(req,res)=>{
//    console.log("request nodemonhandler method");
  //  res.send("request nodemon  handler method");
//});

app.use("/admin",adminAuth);

app.get("/admin/getAllusers",(req,res)=>{
    console.log("get all users");
    res.send("get all users");
})

app.get("/admin/deleteUser",(req,res)=>{
    console.log("User deleted");
    res.send("user deleted");
})
app.get("/test",(req,res)=>{
   
    res.send("request get method");
});

app.post("/user",(req,res)=>{
   
    res.send({"Name":"Venkat","Lastname":"Krishna"});
});
// app.use("/",(req,res)=>{
    
//     res.send("Hello");
// });
app.listen(3000, ()=>{
    console.log("Server is running successfully on port no 3000");
});