import { createSlice } from '@reduxjs/toolkit';
import React from 'react'


const themeSlice = createSlice({
    name: 'Theme',
    initialState: {
        theme: 'light',
        themeButton: '🌅'
    },

    reducers: {
        toggleTheme: (state) => {

            state.theme = state.theme === 'light' ? 'dark' : 'light';
            state.themeButton = state.theme === 'light' ? '🌃' : '🌅';
        }
    }


});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer