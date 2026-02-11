'use client'
import React, { useState } from 'react';
import { addTodo, deleteTodo, editTodo, searchTodo } from '../action';
import { useRouter } from 'next/navigation';

interface TODO {
    id:number,
    text:string,
    checked:boolean
}
const TodoClient = ({todo}:{todo:TODO[]}) => {
    const [input,setInput] = useState("");
    const[isEdit,setIsEdit] = useState(false);
    const [editInput,setEditInput] = useState("");
    const [search,setSearch] = useState("");
    const router = useRouter()
    const onSubmit = async()=>{
        await addTodo(input);
        setInput('');
        router.refresh()
    }
    const onEditSubmit = async(id:number)=>{
        editTodo(editInput,id);
        setIsEdit(false);
        setEditInput('')
        router.refresh();
    }
    const handleOnDelete =(id:number)=>{
      deleteTodo(id);
      router.refresh()
    }
    const handleOnSearch = ()=>{
        searchTodo(search);
        setSearch("");
        router.refresh()
    }
  return(
    <div className='flex flex-col gap-5'>
    
      <div className='flex gap-10 '>
      <input placeholder='Enter Task' type="text"  value={input} className='border-2  border-white h-8 w-40 text-white  ' onChange={e=>setInput(e.target.value)} />
      <button className='w-30 border-2 border-white rounded-2xl bg-white cursor-pointer' onClick={onSubmit}>ADD</button>
        
      </div>
      <div className='flex gap-10 '>
        <input className='border-2  border-white h-8 w-40 text-white' type="text" placeholder='Search' onChange={e=>setSearch(e.target.value)}/>
        <button  className='w-30 border-2 border-white rounded-2xl bg-white cursor-pointer' onClick={handleOnSearch}>Search</button>
      </div>
      <h2 className='text-2xl border-b-2 text-center border-white  text-white '>TODO LIST</h2>
      <div className='flex flex-col items-center gap-5'>
          {
        todo.map((item:TODO)=>(
          <div className='flex gap-2' key={item.id}>
            
           {
           isEdit? 
           <input  className='border-2  border-white h-8 text-white  w-40'  type='text' onChange={(e)=>setEditInput(e.target.value)} placeholder='edit'/>
            :
           <li className='text-white text-xl border-b-2 border-white w-30 text-center'>{item.text}</li>
          }
            {isEdit?
              <button className='w-20 border-2 border-white rounded-2xl bg-white cursor-pointer' onClick={()=>{onEditSubmit(item.id)}}>Submit</button>:
              <button className='w-20 border-2 border-white rounded-2xl bg-white cursor-pointer' onClick={()=>setIsEdit(true)}>Edit</button>}
              <button className='w-20 border-2 border-white rounded-2xl bg-white cursor-pointer' onClick={()=>handleOnDelete(item.id)}>Delete</button>
            </div>
        ))
      }
      </div>
    
    </div>
  ); 
}

export default TodoClient;
