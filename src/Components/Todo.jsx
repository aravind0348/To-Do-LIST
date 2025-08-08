  
  const Todo=({text,dele,com})=>{
    return(
        <div className="flex mt-3">
           <h1 className="w-8/12">{text}</h1>
           <button className="h-8 w-20 ml-0 bg-green-500 text-white rounded-md" 
          onClick={
            ()=>{
              com(text);
              dele(text);
            }
          }>complete</button>
           <button className="h-8 w-16 mx-2 bg-red-500 text-white rounded-md" onClick={()=>{
             dele(text);
           }}>Delete</button> 
        </div>
    )
  }
  export default Todo;