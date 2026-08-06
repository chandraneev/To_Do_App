import Container from "./container";
import Todolist from "./todolist";
import { useContext } from "react";
import { Todoitemstore } from "../store/todo_item_store";

function Todoitem(){
    let {todoitems} = useContext(Todoitemstore);
   
    return<> 
    {   todoitems.map((item)=>
        <Container key={item._id}>
            <Todolist
            todoname={item.todoname} 
            tododate={item.tododate} 
            todotime={item.todotime}
            todoid={item._id}
            completed={item.completed}>
            </Todolist>
        </Container>)
    }

</>
}

export default Todoitem;