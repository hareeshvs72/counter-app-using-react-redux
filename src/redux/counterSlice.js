import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({
    name:'counter',
    initialState: {
        count : 0
    },
    reducers:{
        increment:(state)=> {
            state.count += 1
        },
        decrement:(state)=>{
           state.count--
        },
        reset:(state)=>{
            return {...state,count:0}
        },
        incremnetByAmount:(state,actionBYcounter)=>{
            state.count += actionBYcounter.payload
        }
    }
})

export const {increment,decrement,reset,incremnetByAmount} = counterSlice.actions
export default counterSlice.reducer