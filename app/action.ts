'use server'

import { addTodo as add, editTodo as edit, deleteTodo as deleteT, searchTodo as search } from "./db"

export const addTodo = async(text:string)=>{
    await add(text)
}

export const editTodo = async(text:string,id:number)=>{
    await edit(text,id)
}

export const deleteTodo = async(id:number)=>{
    await deleteT(id)
}

export const searchTodo = async(text:string)=>{
    await search(text)
}