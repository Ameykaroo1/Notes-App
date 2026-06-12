import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  const[title,settitle] = useState('')
  const[detail,setdetail] = useState('')

  const[task,settask]= useState([])


  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask =[...task];

    copyTask.push({title,detail})

    settask(copyTask)

    settitle("")
    setdetail("")
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task];
    
    copyTask.splice(idx,1)
    
    settask(copyTask)
  }

  
  return (
    <div className='h-full lg:flex bg-black  text-white '>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} 
      className='flex items-start flex-col  px-10 py-10 lg:w-1/2 gap-4'>

        <h1 className=' text-4xl font-bold'>Add Notes</h1>

        <input 
          className='font-medium px-5 py-2 border-2 w-full h-10 rounded outline-none'
          type="text" 
          placeholder='Enter notes heading' 
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
          }}
        />

      <textarea 
        className='px-5 font-medium h-32  py-2 w-full border-2 rounded outline-none'
        placeholder='Enter Details'
        value={detail}
        onChange={(e)=>{
          setdetail(e.target.value)
        }}>
      </textarea>


      <button 
        className=' font-medium w-full h-10 outline-none bg-white px-5 py-2 text-black rounded'>
        Add Notes
      </button>

      </form>

      <div className=' p-10 lg:border-l-2 lg:w-1/2'>
      <h1 className=' text-4xl font-bold'>Your Notes</h1>
        <div className=' flex flex-wrap gap-5 mt-5 overflow-auto h-[90] '>
          
          {task.map(function (elem,idx){
            return(
              <div key={idx} className="flex justify-between flex-col items-start h-52 p-3 w-40 rounded-xl relative bg-cover pt-9 pb-4  text-black bg-white ">
                <div>
                   <h3 className=' text-center leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-3 leading-tight font-medium text-gray-700````+ text-sm'>{elem.detail}</p>
                </div>
                
                <button onClick={()=>{
                  deleteNote(idx)
                }} className='w-full py-2 text-xs rounded font-bold bg-red-500 cursor-pointer active:scale-95 text-white '>Delete</button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
//7.6