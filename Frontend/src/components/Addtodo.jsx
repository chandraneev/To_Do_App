import { useRef, useState } from "react";
import { useContext } from "react";
import { Todoitemstore } from "../store/todo_item_store";
import { useNavigate } from "react-router-dom";


function AddTodo(){
  const navigate =useNavigate();
  let {addnewitem} = useContext(Todoitemstore);
  let todonameelement=useRef();
  let tododateelement=useRef();
  let todotimeelement=useRef();

  let handlebtnclick= async(event)=>{
    event.preventDefault();
    const formdata={
     todoname: todonameelement.current.value,
     tododate: tododateelement.current.value,
     todotime: todotimeelement.current.value,
    };

    const result = await addnewitem(formdata);

    if(!result.success){
      alert(result.message);
      navigate("/login");
      return;
    }
    todonameelement.current.value="";
    tododateelement.current.value="";
    todotimeelement.current.value=""; 
  }

    return<>
    <div className="con1"> 
    <form className="row"  onSubmit={handlebtnclick}>

    <div className="col-5">
      <input type="text" className="inputtxt" ref={todonameelement} placeholder="Enter To-Do Here" required/>
    </div>

    <div className="col-3">
      <input type="date" className="inputtxt" ref={tododateelement} required />
    </div>

    <div className="col-2">
      <input type="time" className="inputtxt" ref={todotimeelement} required/>
    </div>

    <div className="col-2">
      <button type="submit" className="btn btn-success">Add</button>
    </div>
    
  </form>
  </div>
  </>
}

export default AddTodo;