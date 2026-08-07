import React, { useContext } from "react";
import Heading from "./components/Heading";
import AddTodo from "./components/Addtodo";
import Welcomemsg from "./components/welcomemsg";
import Todoitem from "./components/todoitem";
import "./App.css";
import { FaToggleOff } from "react-icons/fa6";
import { Todoitemstore } from "./store/todo_item_store";
import { Link, useNavigate } from "react-router-dom";


function App() {
  const navigate =useNavigate();
  let {handlelogout, todoitems, isloggedin} = useContext(Todoitemstore);

  async function Logoutbtn(){
    const result = await handlelogout();
    if(result.success){
      alert(result.message);
      navigate("/login");
      return;
    }
  };

  
  return<>
  <div className="col-2" id="reglog">
    {isloggedin ? (<button className="btn btn-outline-danger" id="logout" onClick={Logoutbtn}>Logout</button>) : 
    (<><Link to="/registration"><button className="btn btn-primary">Register</button></Link> 
    <Link to="/login"><button className="btn btn-primary">Login</button></Link></>)}
  </div>
  <center>
    <Heading></Heading>
    <AddTodo></AddTodo>
    {todoitems.length===0 && <Welcomemsg></Welcomemsg>}
    <Todoitem></Todoitem>
  </center>
  </>
  
}

export default App;
