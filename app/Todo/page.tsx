import React from 'react';
import { getTodo } from '../db';
import TodoClient from '../components/todoClient';

const Page = async() => {
    const todo = await getTodo()
  return (
    <div className='flex justify-center h-screen items-center'>
    <div className='flex flex-col items-center w-[40vw] gap-10  bg-blue-400 h-[70vh] overflow-auto'>
      <h1 className='text-3xl border-b-2 border-white  text-white pt-5'>TODO LIST</h1>
      <TodoClient todo={todo}/>
    </div>
  </div>
  );
}

export default Page;
