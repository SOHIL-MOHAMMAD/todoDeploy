'use client';

import { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { FaCheck } from "react-icons/fa";

interface TODOITEM {
  id: number;
  text : string;
  complete: boolean;
}

const LOCAL_STORAGE_KEY = 'storage_key';


const TodoList = () => {
  const [value, setValue] = useState<string>('');
  const [editId, setEditId] = useState<number | null>(null);
  const [task, setTask] = useState<TODOITEM[]>([])
  
  useEffect(()=>{
    const savedTask = localStorage.getItem(LOCAL_STORAGE_KEY);
    if(savedTask){
      setTask(JSON.parse(savedTask))
    }
  },[])


  useEffect(()=>{
    localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(task))
  },[task])


  const handleSubmit =(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    console.log(value);
  
    const trimValue = value.trim();
    if(!trimValue) return;
  
    if(editId){
      setTask((prevtask)=> prevtask.map((t)=> (t.id === editId ? {...t,text:trimValue} : t))
    );
    setEditId(null);
    setValue('');
    return
    }

    if(task.some((t)=> t.text.toLowerCase() === trimValue.toLowerCase())){
      alert('task already exists');
      return;
    }

    const newTask : TODOITEM ={
      id  : Date.now(),
      text : trimValue,
      complete :  false,
    }

    setTask((prevtask)=> [...prevtask, newTask]);

    setValue('');

  }

  const handleInput = (e:React.ChangeEvent<HTMLInputElement>)=>{
    setValue(e.target.value)
  }

  const handleDelete = (id:number)=>{
    setTask((prevtask)=> prevtask.filter((t)=>t.id !== id))
  }

  const handleEdit = (id:number,currentText:string)=>{
    setValue(currentText);
    setEditId(id);
  }

  const handleToggle = (id:number)=>{
    setTask((prevtask)=>prevtask.map((t)=>
      t.id ===id ? {...t, complete:!t.complete} : t))
  }

  return (
    <div className="min-h-screen flex flex-col  items-center ">
      <form action="" className="my-10" onSubmit={handleSubmit}>
        <input type="text"
        value={value}
        onChange={handleInput}
        placeholder="enter your task..."
        className="border-2 px-10 py-4 text-xl font-bold tracking-wider rounded-l-full outline-none"/>
        <button type='submit'
        className="border-2 px-10 py-4 text-xl font-bold tracking-wider rounded-r-full outline-none">
        SET
        </button>
      </form>

      <ul className="">
        {task.map((todo)=>{

          const textStyle = todo.complete ? 'line-through opacity-50' : '';

          return(
          
          <li
          key={todo.id} 
          className="flex 
          justify-between 
          items-center 
          text-2xl 
          tracking-wider 
          bg-pink-500 
          text-white 
          font-extrabold 
          border-l-6 
          border-pink-900 
          px-2 py-5 
          rounded-2xl mb-5">
          <div className="flex w-[55vh] px-4 justify-between items-center">
          <span className={textStyle}>{todo.text}</span>

          <span className="flex gap-3 items-center">
            <button onClick={()=>handleDelete(todo.id)}><MdDelete /></button>
            <button onClick={()=>handleEdit(todo.id,todo.text)}><MdEdit /></button>
            <button onClick={()=>handleToggle(todo.id)}><FaCheck /></button>
          </span>
          </div>

        </li>
        )
        })}
  
      </ul>
    </div>
  )
}

export default TodoList
