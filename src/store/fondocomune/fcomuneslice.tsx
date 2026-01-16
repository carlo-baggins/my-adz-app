import { createSlice } from '@reduxjs/toolkit';
import type FondoComuneModel from '../../model/fondocomune';


interface FondoComuneState {
    fondoComune ?: FondoComuneModel;
    
}
const initialState : FondoComuneState = {};
const fcslice = createSlice(
    {
        name : 'fondocomune',
        initialState : initialState,
        reducers : {

        }
    }
);


export default fcslice.reducer;