const mongoose =require('mongoose');
const connectDB = async()=>{
    mongoose.connect("mongodb+srv://admin:Admin123@blogcluster.z6aseh3.mongodb.net/devTinder");
};
  module.exports = connectDB;
