import React, {useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask } from "./redux/todoSlice";

export default function App(){
  const [task, setTask]=useState("")
  const todos=useSelector((state)=>state.todos.tasks)

  const dispatch=useDispatch()

  const handelAddTask=()=>{
    if(task.trim()!==""){
      dispatch(addTask(task))
      setTask("")
    }
  }

  return(
    <>
    <div style={{textAlign:"center", marginTop:"40px"}}>
      <h1>ToDo App (Reduc Toolkit)</h1>

      <input type="text" value={task} onChange={(e)=>setTask(e.target.value)}
      placeholder="Enter Task "/>

      <button onClick={handelAddTask}>Add Task</button>

      <ul style={{listStyle:'none', padding:0, marginTop:"20px"}}>
        {
          todos.map((todo)=>(
            <li key={todo.id} style={{margin:"10px 0"}}>{todo.text}
            <button onClick={()=>dispatch(deleteTask(todo.id))} style={{marginLeft:"10px", color:"red"}}>Delete</button>
            </li>
          ))
        }
      </ul>
    </div>
    </>
  )
}