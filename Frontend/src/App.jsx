import React, { useContext } from "react";
import Heading from "./components/Heading";
import AddTodo from "./components/Addtodo";
import Welcomemsg from "./components/welcomemsg";
import Todoitem from "./components/todoitem";
import "./App.css";
import { FaToggleOff } from "react-icons/fa6";
import { Todoitemstore } from "./store/todo_item_store";
import { Link, useNavigate } from "react-router-dom";
import { MdAccountCircle } from "react-icons/md";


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
    {isloggedin ? (<><h5 className="logo"><i>what<b>TODO</b></i></h5><div className="logbtn"><Link to="/account"><MdAccountCircle className='icon'/></Link>
    <button className="btn btn-outline-danger" id="logout" onClick={Logoutbtn}>Logout</button></div></>) : 
    (<><h6 className="logo"><i>what<b>TODO</b></i></h6><div className="logbtn2"><Link to="/registration"><button className="btn btn-primary">Register</button></Link> 
    <Link to="/login"><button className="btn btn-primary">Login</button></Link></div></>)}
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
