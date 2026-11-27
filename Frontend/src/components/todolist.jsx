import React from "react";
import { useContext,useState } from "react";
import { Todoitemstore } from "../store/todo_item_store";


function Todolist({todoname, tododate, todotime, todoid, completed}){
    let {deleteitem, updateitem} = useContext(Todoitemstore);
   
    
    return<>
    <div className="row">
    <div className="col-5">
        <input type="radio" checked={completed} onChange={()=> updateitem(todoid, completed)}
         style={{accentColor:"rgb(162 23 160)", width:"30px", height:"30px"}}/>
        
        <div className=" box">{todoname}</div>
    </div>
    <div className="col-3">
        <div className=" box">{tododate}</div>
    </div>
    <div className="col-2">
        <div className=" box">{todotime}</div>
    </div>
    <div className="col-2">
      <button type="button" className="btn btn-outline-danger" onClick={()=>deleteitem(todoid)}>Delete</button>
    </div>
  </div>
  </>
}

export default Todolist;

