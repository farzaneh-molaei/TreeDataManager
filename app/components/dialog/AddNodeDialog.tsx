import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

type Props = {
    open: boolean;
    setOpen: (value: boolean) => void;
    onSubmitForm: (value: string) => void;
}

export default function FormDialog({ open, setOpen, onSubmitForm }: Props) {

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const formJson = Object.fromEntries(formData.entries()) as {
            title: string;
        };
        const email = formJson.title;
        onSubmitForm(email);
        handleClose();
    };

    return (
        <React.Fragment>
            <Dialog open={open} onClose={handleClose} sx={{
                '& .MuiDialog-paper': {
                    direction: 'rtl',
                    textAlign: 'right',
                    fontFamily: 'Vazirmatn, IRANSans, sans-serif',
                },
            }}>
                <DialogTitle>افزودن زیر شاخه</DialogTitle>
                <DialogContent sx={{ width: "500px" }}>
                    <DialogContentText>
                        عنوان مورد نظر وارد نمایید:
                    </DialogContentText>
                    <form onSubmit={handleSubmit} id="subscription-form">
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="title"
                            name="title"
                            label="عنوان"
                            type="text"
                            fullWidth
                            variant="standard"
                            InputLabelProps={{
                                style: { right: 0, left: 'auto', textAlign: 'right' },
                            }}
                            inputProps={{
                                style: { textAlign: 'right', direction: 'rtl' },
                            }}
                        />
                    </form>
                </DialogContent>
                <DialogActions sx={{ justifyContent: "space-between" }}>
                    <Button type="submit" form="subscription-form">
                        افزودن
                    </Button>
                    <Button onClick={handleClose}>بازگشت</Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}
