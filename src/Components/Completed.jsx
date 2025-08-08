const Completed=({text})=>{
    return (
            <div className="flex mt-3">
           <h1 className="w-3/4">{text}</h1>
           <button className="h-8 w-20 ml-0 bg-green-500 text-white rounded-md">completed</button>
        </div>
    )
}
export default Completed;