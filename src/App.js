
import './App.css';
import Todo from './Components/Todo';
import { useEffect, useState } from 'react';
import Completed from './Components/Completed';
function App() {
  const[arr,setArr]=useState([]);
  const[searchtext,setSearchText]=useState("");
  const[ftask,setFtask]=useState([]);
    const del=(text)=>
    {
      let newdata=arr.filter((val)=>val!=text);
      setArr(newdata);
    }
    const complete=(newone)=>{
       setFtask(ftask=>[...ftask,newone]);
    }
  return (
    <div className='App border-2 rounded-md h-[650px] w-[450px] bg-white'>
         <h1 className='text-3xl font-bold'>My to do list</h1>
         <div className='flex items-center m-4'>
            <input type="text" placeholder='To do task' className='w-10/12 h-16 border-2 border-black  pl-3'value={searchtext} onChange={(e)=>{setSearchText(e.target.value)}}></input>
            <button className='h-10 w-10 rounded-full bg-black text-white ml-3'onClick={
              ()=>{
                setArr(arr=>[...arr,searchtext]);
                setSearchText("");
              }
            }>+</button>
         </div>
         <div>
            <h1 className='font-medium'>To be completed</h1>
            {
              arr.map((data)=><Todo text={data} dele={del} com={complete}/>)
            }
         </div>
         <div>
          <h1 className='font-medium'>Completed</h1>
           
           {
              ftask.map((task)=><Completed text={task} />)
           }
           
         </div>
    </div>
  );
}

export default App;
