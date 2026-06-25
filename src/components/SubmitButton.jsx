import { LoadingButton } from "@mui/lab";
import { MdSave } from "react-icons/md";

export const SubmitButton = ({sx = null, title = 'GUARDAR', onClick = null, disabled, loading = false, size='large',color="success"}) =>{
    return (
        <LoadingButton
            sx = { sx }
            color={color}
            variant="contained"
            size= {size}
            loading = {loading}
            disabled = {disabled}
            onClick = { onClick }
            startIcon = {<MdSave />}
            >
            {title}
        </LoadingButton>
    )
}