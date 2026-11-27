const express=require ('express');
const Router=express.Router();
const userController=require("../Controller/UserController");
const {Registervalidator} = require ("../Vallidators/Registervalidator");
const {isLogin}=require("../middleware/Auth");
const {checkauth}=require("../middleware/Auth");

Router.post("/registration", Registervalidator, userController.Register);
Router.post("/login",userController.Login);
Router.put("/edit-info", isLogin, userController.Updateuser);
Router.post("/logout",userController.Logout);
Router.get("/check-auth", isLogin, checkauth);

module.exports=Router;