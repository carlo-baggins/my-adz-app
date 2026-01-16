import { configureStore } from "@reduxjs/toolkit";
import fcslice from './fondocomune/fcomuneslice'

const store = configureStore({
    reducer : {
        fondocomune : fcslice
    }
});

export default store;