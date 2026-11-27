const Todo = require("../Model/TodoModel");

exports.CreateTodo=async(req,res)=>{
    const {todoname,tododate,todotime}=req.body;
    const todo= await Todo.create({
        todoname,tododate,todotime, user: req.session.userid,
    })
    res.status(201).json(todo);
}

exports.GetTodos=async(req,res)=>{
    if(!req.session.userid){
        return res.status(404).json({message:"user not found"});
    }
    const todos=await Todo.find({user: req.session.userid});
    res.status(200).json(todos);
}

exports.DeleteTodo=async(req,res)=>{
    const id= req.params.id;
    await Todo.findByIdAndDelete(id);
    res.status(200).json(
    "deleted successfully"
    );
}

exports.UpdateTodo=async(req,res)=>{
    const {id, completed}= req.body;
    const updateddata=await Todo.findByIdAndUpdate(id,{completed},{returnDocument:"after"});
    res.status(200).json(updateddata);
}