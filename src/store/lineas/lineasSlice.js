import { createSlice } from "@reduxjs/toolkit";

const defaultInitialState = {
    lineas: [],
    cargandoListarLineas: false,
    errorListarLineas: null,
};

export const lineasSlice = createSlice({
    name: 'lineas', 
    initialState: defaultInitialState,
    reducers: {
        onStartListarLinea: ( state ) => {
            state.cargandoListarLineas = true;
            state.errorListarLineas = null;
        },
        onOKListarLinea: ( state, { payload : lineas} ) => {
            state.lineas = lineas;
        },
        onErrorListarLinea: ( state, { payload} ) => {
            state.errorListarLineas = payload;
        },
        onFinallyListarLinea: ( state ) => {
            state.cargandoListarLineas = true;
        },
        reset : (state)=>{
            state = defaultInitialState;
        }
    }
});

export const {
    onStartListarLinea,
    onOKListarLinea,
    onErrorListarLinea,
    onFinallyListarLinea,
    reset
} = lineasSlice.actions;