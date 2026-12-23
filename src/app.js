const express= require('express');
const connectDB = require("./config/database");
const User =require("./models/user");
 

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

app.post("/signup",async (req,res)=>{
    const user =new User({
        firstName :"Venkata",
        lastName:"Manne",
        emailId:"venkatakrishna.manne96@gmail.com",
        password :"Admin@123"
    });
    try{
   await  user.save();
   res.send("user added successfully!");
    }
    catch(err){
        res.status(400).send("Error saving the user :"+err.message);
    }

});
connectDB().then(()=>{
    console.log("Database connection succsessful..");
    app.listen(3000, ()=>{
    console.log("Server is running successfully on port no 3000");
});
}).catch(err=>{
   console.error("databse cannot be connected");
   
})
// app.use("/",(req,res)=>{
    
//     res.send("Hello");
// });
