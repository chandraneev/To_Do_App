const express=require ('express');
const Router=express.Router();
const userController=require("../Controller/UserController");
const {Registervalidator} = require ("../Vallidators/Registervalidator");
const {isLogin}=require("../middleware/Auth");
const {checkauth}=require("../middleware/Auth");

Router.post("/registration", Registervalidator, userController.Register);
Router.post("/login",userController.Login);
Router.put("/edit-info", userController.Updateuser,isLogin);
Router.post("/logout",userController.Logout);
Router.get("/check-auth",checkauth);

module.exports=Router;