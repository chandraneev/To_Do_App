const express=require ('express');
const Router=express.Router();
const todoController=require("../Controller/TodoController");
const {isLogin}=require("../middleware/Auth");

Router.get("/todo", isLogin, todoController.GetTodos);
Router.post("/todo", isLogin, todoController.CreateTodo);
Router.delete("/todo/:id", isLogin, todoController.DeleteTodo);
Router.put("/todo/:id", isLogin, todoController.UpdateTodo);

module.exports=Router;