import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    userId: null,
    username: null,
    role: 0,
}

export const counterSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAuth: (state, action) => {
            state.userId = action.payload.userId;
            state.username = action.payload.username;
            state.role = action.payload.role;
        },
        logout: (state) => {
            state.userId = null;
            state.username = null;
            state.role = 0;
        }
    },
})

// Action creators are generated for each case reducer function
export const { setAuth, logout } = counterSlice.actions

export default counterSlice.reducer