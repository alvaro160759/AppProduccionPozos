import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';

export const ModalContraseña = (props) => {

    const [showPassword, setShowPassword] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);

    const verContraseñaNueva = () => {
        setShowPassword(!showPassword);
    };

    const verContraseñaRepetida = () => {
        setShowPassword2(!showPassword2);
    };

    return (
        <Dialog open={props.open}
            onClose={props.cerraDialog}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description">
            <DialogTitle id="alert-dialog-title">

                <Typography variant='p' fontWeight='bold' textAlign={'center'}>
                    {props.titulo}
                </Typography>
            </DialogTitle>
            <DialogContent dividers color='success'>
                <TextField
                    margin="normal"
                    required
                    value={props?.nuevaClave}
                    label={"Nueva contraseña "}
                    type={showPassword ? 'text' : 'password'}
                    color='success'
                    error={props?.nuevaClave?.length < 6 ? true : false}
                    helperText={props?.nuevaClave?.length < 6 ? "contraseña minima de 6 caracteres" : ""}
                    size="small"
                    onChange={(e) => props.cambiarNuevaClave(e)}
                    InputProps={{
                        endAdornment: (
                            <Box position="end">
                                <IconButton onClick={verContraseñaNueva} >
                                    {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                                </IconButton>
                            </Box>
                        ),
                    }}
                />
                <br />
                <TextField
                    margin="normal"
                    required
                    value={props?.repetirClave}
                    label={"Repetir contraseña"}
                    type={showPassword2 ? '' : 'password'}
                    color='success'
                    size="small"
                    error={props?.nuevaClave != props?.repetirClave ? true : false}
                    helperText={props?.nuevaClave != props?.repetirClave ? "contraseña no coincide" : ""}
                    onChange={(e) => props.cambiarRepetirClave(e)}
                    InputProps={{
                        endAdornment: (
                            <Box position="end">
                                <IconButton onClick={verContraseñaRepetida}   >
                                    {showPassword2 ? <MdVisibilityOff /> : <MdVisibility />}
                                </IconButton>
                            </Box>
                        ),
                    }}
                />
            </DialogContent>
            <DialogActions sx={{ alignItems: 'center', alignContent: 'center' }}>
                <Button onClick={props.cerrar} variant='contained' color='error'>Cancelar</Button>

                <Button
                    onClick={props.guardar}
                    variant='contained'
                    color='success'
                    disabled={props?.nuevaClave != props?.repetirClave || props?.nuevaClave == "" || props?.nuevaClave?.length < 6 ? true : false}
                >Guardar
                </Button>
            </DialogActions>
        </Dialog>
    )
}

