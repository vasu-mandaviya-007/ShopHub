
import React from 'react';
import { Dialog, DialogContent, DialogActions, Button } from '@mui/material';
import { LogOut } from 'lucide-react';
import { useAuthContext } from '../context/AuthContext';

const dialogSx = {
    '& .MuiDialog-paper': {
        borderRadius: '15px',
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.04), rgba(255,255,255,0.04))',
    },
    '& .MuiBackdrop-root': {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(4px)',
    }
};

const LogoutModal = () => {
    const { isLogoutModalOpen, cancelLogout, confirmLogout } = useAuthContext();

    return (
        <Dialog
            open={isLogoutModalOpen}
            onClose={cancelLogout}
            maxWidth="xs"
            fullWidth
            sx={dialogSx}
        >
            <DialogContent className="px-6! pt-9! pb-6! text-center relative overflow-hidden">
                {/* Ambient glow behind the icon */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-rose-500/10 dark:bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-rose-400 to-red-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-rose-500/30">
                    <LogOut className="text-white" size={26} />
                </div>

                <h2 className="relative text-lg font-extrabold text-base-900 dark:text-base-50 mb-2 tracking-tight">
                    Ready to leave?
                </h2>
                <p className="relative text-[13px] text-base-500 dark:text-base-400 leading-relaxed">
                    Are you sure you want to log out of your admin account?
                </p>
            </DialogContent>

            <DialogActions className="bg-base-100/60! dark:bg-white/3! px-6! py-4! justify-center! gap-3 border-t border-base-200/70 dark:border-white/8">
                <Button
                    variant="contained"
                    onClick={cancelLogout}
                    disableElevation
                    className="bg-base-200! dark:bg-base-800! text-base-700! dark:text-base-200! hover:bg-base-300! dark:hover:bg-base-700! shadow-none!"
                    sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 700, fontSize: '13px', fontFamily: 'inherit', px: 4, py: 1.1 }}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={confirmLogout}
                    disableElevation
                    className="text-white! shadow-none!"
                    sx={{
                        borderRadius: '10px',
                        textTransform: 'none',
                        fontWeight: 700,
                        fontSize: '13px',
                        fontFamily: 'inherit',
                        px: 4,
                        py: 1.1,
                        background: 'linear-gradient(135deg, var(--color-rose-500), var(--color-red-600))',
                        boxShadow: '0 8px 20px -4px rgba(244,63,94,0.4)',
                        transition: 'all .15s ease',
                        '&:hover': {
                            boxShadow: '0 10px 26px -4px rgba(244,63,94,0.55)',
                            transform: 'translateY(-1px)',
                        },
                    }}
                >
                    Log Out
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default LogoutModal;