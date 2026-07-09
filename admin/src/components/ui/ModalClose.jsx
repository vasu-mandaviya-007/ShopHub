import React from "react";
import { X } from "lucide-react";
import { IconButton } from "@mui/material";


const ModalClose = ({ onClose, disabled=false }) => (

    <IconButton
        disabled={disabled}
        aria-label="close"
        sx={
            {
                backgroundColor: "var(--color-base-100)",
                "&:hover": { background: "var(--color-base-200)" },
                ".dark &": {
                    backgroundColor: "var(--color-base-800)",
                    "&:hover": { background: "var(--color-base-700)" },
                }
            }
        }
        onClick={onClose}
    >
        <X size={20} />
    </IconButton>
);


export default ModalClose;