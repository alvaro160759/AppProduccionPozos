import { Icon, IconButton, InputAdornment, TextField } from '@mui/material';
import React, { useState } from 'react';
import { MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md';

export const PasswordField = (props)=>  {
  const [showPassword, setShowPassword] = useState(false);

  const handleClick = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
  };

  return (
    <TextField
      
      sx={{
        mt:2,
        //background: 'rgb(232, 241, 250)',
        borderRadius:9,
        [`& fieldset`]: {borderRadius: 9}
        }}          
      variant="outlined"
      color='success'
      focused
      fullWidth
      id={'txtPassword'}
      label={'Contraseña'}
      type={showPassword ? 'text' : 'password'}
      inputProps={{ minLength: 6 }}
      size='small'
      onChange={props.onChange}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={handleClick} onMouseDown={handleMouseDown}>
              {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
            </IconButton>
          </InputAdornment>
        ),
        startAdornment: (
          <InputAdornment position="start">
            <Icon sx={{ml:1}}>
              <MdLock  />
            </Icon>
          </InputAdornment>
        )
      }}
    />
  );
};