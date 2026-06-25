import { toast } from 'react-toastify';

export const Toast = ({label,id,type,theme='colored',autoClose=3000}) => {

  toast.warning(label,{
    toastId:id,
    type:type,    
    theme: theme,
    position:'bottom-center',
    pauseOnHover: false,
    style:{ fontSize:20 },
    autoClose:autoClose,
  }); 
}

export const Toast_error = ({label,id,type,theme='colored',autoClose=3000}) => {

  toast.error(label,{
    toastId:id,
    type:type,    
    theme: theme,
    position:'bottom-center',
    pauseOnHover: false,
    style:{ fontSize:20 },
    autoClose:autoClose,
  }); 
}

