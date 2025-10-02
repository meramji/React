import { createSlice } from "@reduxjs/toolkit";

const recactslicer =createSlice({
    name:"Slice1",
    initialState:{count:0},
    reducers:{
        Increment:(state)=>{state.count=state.count+1},
        Decrement:(state)=>{state.count=state.count-1},
        Reset:(state)=>{state.count=0},
        Customincreaser:(state,action)=>{state.count+=action.payload}
    }
})

export const {Increment,Decrement,Reset,Customincreaser}=recactslicer.actions;

export default recactslicer.reducer;