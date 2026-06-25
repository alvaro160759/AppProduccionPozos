import React, { useState } from 'react';
import { Autocomplete,TextField,Box } from '@mui/material';

export const Autocompletar =({options,label,value,error,cambiar,readOnly,open,sx,onOpen,onClose,focused})=> {

        return (            
        <Autocomplete
        id="txtAutocomplete"   
        value={value}   
        getOptionLabel={option=>option.descripcion ? option.id_consumidor.trim()+ ' - ' +option.descripcion : ''}
        options={options}
        disableClearable={readOnly}
        open={open}   
        onOpen={onOpen}  
        onClose={onClose} 
        renderInput={(params) => 
        <TextField  
          {...params} 
          size={"small"} 
          label={label} 
          focused={focused}
          helperText={error === "" ? "Seleccione campo":'' } 
          InputProps={{ ...params.InputProps, readOnly:readOnly,sx}}
        />}
        
        
        isOptionEqualToValue={(option, val) => option.descripcion == val.descripcion}
        onChange={(event, newValue) => cambiar(event,newValue)  }
        noOptionsText={"Sin resultado"}
        
        renderOption={(props,item)=>(
          <Box component="li" {...props} key ={item.id}>
            {item.id_consumidor} - {item.descripcion}
          </Box>
        )}
        />
        );
    
}


 