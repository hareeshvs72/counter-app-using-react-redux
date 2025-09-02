import React, { useEffect, useRef } from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset,incremnetByAmount } from './redux/counterSlice'

function Counter() {

const {count} =   useSelector(state=>state.counterReducer)
const dispatch = useDispatch()

const inputRef = useRef()

const handileAmount = ()=>{
  if(inputRef.current.value){
           dispatch(incremnetByAmount(+inputRef.current.value))
  }
  else{
    alert("input valid amount")
  }
   
}
 
  return (
    <>
     
     


    <div className='d-flex align-items-center justify-content-center flex-column w-100 my-2 py-5 border container shadow'>
             <h3>Counter Copmonent</h3>
              <h1 className='text-danger'>{count}</h1>
              <div >
                  <button onClick={()=>dispatch(increment())} className='btn btn-primary rounded me-2'>Increment</button>
                 <button  onClick={()=>dispatch(decrement())} className='btn btn-warning rounded me-2'>Decrement</button>
                  <button onClick={()=>dispatch(reset())} className='btn btn-success rounded'>Reset</button>
              </div>
    </div>

    <div className='d-flex align-items-center justify-content-center w-100 my-2 py-5 border container shadow'>
        <input ref={inputRef} type="text" className='form-control' />
        <button onClick={handileAmount}  className='btn btn-primary rounded ms-2 px-4 py-2'>Increment by Amount</button>
     </div>

    </>
   
  )
}

export default Counter