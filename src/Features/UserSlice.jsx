
import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name:"userSlice",
    initialState:{
        searchData: [],
    },
    reducers: {
        searchUser:(state,action)=>{
            // console.log(action.payload);
            state.searchData = action.payload
        }    
    }
})
export default userSlice.reducer
export const {searchUser} = userSlice.actions;