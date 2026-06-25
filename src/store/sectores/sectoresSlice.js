import { createSlice } from "@reduxjs/toolkit";

const defaultInitialState = {
    sectores: [],
    cargandoListarSectores: false,
    errorListarSectores: null,
};

export const sectoresSlice = createSlice({
    name: 'sectores', 
    initialState: defaultInitialState,
    reducers: {
        onStartListarSector: ( state ) => {
            state.cargandoListarSectores = true;
            state.errorListarSectores = null;
        },
        onOKListarSector: ( state, { payload : sectores} ) => {
            state.sectores = sectores;
        },
        onErrorListarSector: ( state, { payload} ) => {
            state.errorListarSectores = payload;
        },
        onFinallyListarSector: ( state ) => {
            state.cargandoListarSectores = true;
        },
        reset : (state)=>{
            state = defaultInitialState;
        }
    }
});

export const {
    onStartListarSector,
    onOKListarSector,
    onErrorListarSector,
    onFinallyListarSector,
    reset
} = sectoresSlice.actions;