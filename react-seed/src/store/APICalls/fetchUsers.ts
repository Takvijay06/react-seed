import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk("users/fetchUsers",async ()=>{
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        return response.json();
    }
    catch(e){
        return e;
    }
})