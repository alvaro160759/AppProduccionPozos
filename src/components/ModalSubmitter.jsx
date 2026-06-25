import { Dialog, DialogTitle, DialogContent, DialogActions,Button } from "@mui/material";

import { SubmitButton } from "./SubmitButton";
import { MdCancel } from "react-icons/md";

export const ModalSubmitter = ({
                    children,
                    onSubmit,
                    onClose, 
                    open, 
                    guardar,
                    modalTitle,
                    maxWidth = 'sm',
                    isLoading = false,
                    isDisabled = false
                }) => {
    return (
        <Dialog
                component="form"
                fullWidth
                maxWidth = {maxWidth}
                open={open}
                onClose={onClose}
                onSubmit = {onSubmit}
            >
            <DialogTitle>{modalTitle}</DialogTitle>
            <DialogContent >
                    {children}
            </DialogContent>
            <DialogActions>
                <SubmitButton
                        size="medium"
                        loading = {isLoading}
                        disabled = {isDisabled}
                        onClick={guardar}
                     />
                <Button onClick={onClose} variant="contained" color="error" startIcon={<MdCancel/>}>Cerrar</Button>
            </DialogActions>
        </Dialog>
    )
}