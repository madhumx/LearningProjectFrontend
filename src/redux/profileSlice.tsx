// features/counter/counterSlice.js
import { createSlice } from '@reduxjs/toolkit';

const profileSlice = createSlice({
    name: 'profile',
    initialState: {
        profileImage: null,
        name: null,
        email: null
    },
    reducers: {
        setProfileImage: (state, action) => {
            state.profileImage = action.payload
        },
        setName: (state, action) => {
            state.name = action.payload
        },
        setEmail: (state, action) => {
            state.email = action.payload
        }
    },
});

export const { setProfileImage, setName, setEmail } = profileSlice.actions;
export default profileSlice.reducer;
