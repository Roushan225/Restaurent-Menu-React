import React, { useState,useEffect,useReducer } from 'react'

function UseState() {

    const [num,setNum]=useState(0);

    useEffect(()=>{
        document.title=`Chats(${state})`;                                   //if using useState replace state -> num
    })

    const reducer=(state,action)=>{
        if(action.type==="INC"){
            state=state+1;
        }
        if(action.type==="DEC" && state>0){
            state=state-1;
        }

        return state;

    }
    const [state,dispatch]=useReducer(reducer,0);

  return (
    <section className=' flex justify-center items-center h-[100vh] min-w-full bg-black'>
        <div className='absolute w-[50%] h-[40%] bg-gray-300 rounded-md items-center flex justify-center flex-col'>
            <p className='mb-6 text-5xl'>{state}</p>                                   
            <div className=''>
              <button className='p-5 rounded-lg text-white px-10 bg-slate-800 mr-8' 
            //   onClick={()=>{setNum(num+1)}}
            onClick={()=>{dispatch({type:"INC"})}}
              >
                INC
            </button>  
            <button className='p-5 rounded-lg text-white px-10 bg-slate-800'
            // onClick={()=>{num>0? setNum(num-1):setNum(0)}}
            onClick={()=>{dispatch({type:"DEC"})}}
            >
                Dec
            </button>
            </div>
            
        </div>
    </section>
  )
}

export default UseState