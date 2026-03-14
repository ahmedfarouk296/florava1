import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import {
    isAdminPasswordSet,
    setAdminPassword,
    verifyAdminPassword,
    changeAdminPassword
} from '../lib/adminAuth';

export default function AdminLoginModal({ open, onClose }) {
    const [view, setView] = useState('loading'); // loading, setup, login, change-password
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [showChangePass, setShowChangePass] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (open) {
            checkStatus();
        } else {
            // Reset states when closing
            setView('loading');
            setPassword('');
            setConfirmPassword('');
            setOldPassword('');
            setNewPassword('');
            setShowPassword(false);
            setShowConfirmPassword(false);
            setShowOldPassword(false);
            setError('');
            setMessage('');
        }
    }, [open]);

    const checkStatus = async () => {
        setLoading(true);
        try {
            const isSet = await isAdminPasswordSet();
            setView(isSet ? 'login' : 'setup');
        } catch (err) {
            setError('System error. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const handleSetup = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setError('');
        setLoading(true);
        try {
            await setAdminPassword(password);
            localStorage.setItem('isAdminLoggedIn', 'true');
            setMessage('Setup successful! Redirecting...');
            setTimeout(() => {
                onClose();
                navigate('/'); // Redirect to home
            }, 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const isValid = await verifyAdminPassword(password);
            if (isValid) {
                localStorage.setItem('isAdminLoggedIn', 'true');
                setMessage('Login successful! Redirecting...');
                setTimeout(() => {
                    onClose();
                    navigate('/'); // Redirect to home
                }, 1500);
            } else {
                setError('Incorrect password.');
            }
        } catch (err) {
            setError('Login failed. Check your connection.');
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);
        try {
            await changeAdminPassword(oldPassword, newPassword);
            setMessage('Password updated successfully!');
            setTimeout(() => {
                setMessage('');
                setView('login');
                setOldPassword('');
                setNewPassword('');
            }, 2000);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const modalStyles = {
        '& .MuiPaper-root': {
            borderRadius: '24px',
            padding: '12px',
            maxWidth: '340px',
            width: '95%',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }
    };

    const inputStyles = {
        '& .MuiOutlinedInput-root': {
            borderRadius: '16px',
            backgroundColor: '#F9FAFB',
            '& fieldset': { borderColor: '#E5E7EB' },
            '&:hover fieldset': { borderColor: '#fda4af' },
            '&.Mui-focused fieldset': { borderColor: '#fda4af' }
        },
        '& .MuiInputLabel-root.Mui-focused': { color: '#fda4af' }
    };

    const primaryBtnStyles = {
        backgroundColor: '#fda4af',
        borderRadius: '16px',
        padding: '12px',
        textTransform: 'none',
        fontWeight: 600,
        fontSize: '1rem',
        boxShadow: '0 4px 12px rgba(253, 164, 175, 0.2)',
        '&:hover': {
            backgroundColor: '#fb7185',
            transform: 'translateY(-1px)',
            boxShadow: '0 6px 16px rgba(253, 164, 175, 0.3)'
        },
        '&:active': { transform: 'translateY(0)' },
        transition: 'all 0.2s ease'
    };

    return (
        <Dialog open={open} onClose={onClose} sx={modalStyles}>
            <div className="relative">
                <IconButton
                    onClick={onClose}
                    size="small"
                    sx={{ position: 'absolute', right: 8, top: 8, color: 'gray.400' }}
                >
                    <CloseIcon fontSize="inherit" />
                </IconButton>
            </div>

            <DialogTitle className="flex flex-col items-center pt-6 pb-0">
                <div className="w-14 h-14 bg-pink-50 rounded-full flex items-center justify-center mb-4 border border-pink-100">
                    <LockOutlinedIcon sx={{ color: '#fda4af', fontSize: '1.75rem' }} />
                </div>
                <span className="text-xl font-bold text-gray-900">
                    {view === 'setup' ? 'Admin Setup' : view === 'login' ? 'Admin Login' : 'Change Password'}
                </span>
                <p className="text-[0.8rem] text-gray-500 mt-1 font-normal text-center">
                    {view === 'setup' ? 'Set your initial administrative password.' :
                        view === 'login' ? 'Restricted access area.' : 'Update your administrator credentials.'}
                </p>
            </DialogTitle>

            <DialogContent sx={{ overflow: 'visible', pt: 0 }}>
                {error && (
                    <Box sx={{
                        mb: 2, p: 2,
                        bgcolor: 'rgba(255, 241, 242, 0.8)',
                        color: '#E11D48',
                        borderRadius: '16px',
                        border: '1px solid rgba(251, 207, 212, 0.5)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        textAlign: 'center',
                        boxShadow: '0 4px 12px rgba(225, 29, 72, 0.05)',
                        animation: 'shake 0.4s ease-in-out'
                    }}>
                        {error}
                        <style>{`
                            @keyframes shake {
                                0%, 100% { transform: translateX(0); }
                                25% { transform: translateX(-4px); }
                                75% { transform: translateX(4px); }
                            }
                        `}</style>
                    </Box>
                )}
                {message && (
                    <Box sx={{
                        mb: 2, p: 2,
                        bgcolor: 'rgba(240, 253, 244, 0.8)',
                        color: '#16A34A',
                        borderRadius: '16px',
                        border: '1px solid rgba(187, 247, 208, 0.5)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        textAlign: 'center',
                        boxShadow: '0 4px 12px rgba(22, 163, 74, 0.05)',
                        animation: 'fadeInDown 0.4s ease-out'
                    }}>
                        {message}
                        <style>{`
                            @keyframes fadeInDown {
                                from { opacity: 0; transform: translateY(-10px); }
                                to { opacity: 1; transform: translateY(0); }
                            }
                        `}</style>
                    </Box>
                )}

                {view === 'loading' ? (
                    <div className="flex justify-center py-8">
                        <CircularProgress size={32} sx={{ color: '#fda4af' }} />
                    </div>
                ) : view === 'setup' ? (
                    <Box component="form" onSubmit={handleSetup} sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
                        <TextField
                            label="New Password"
                            type={showPassword ? 'text' : 'password'}
                            fullWidth
                            variant="outlined"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            sx={{ ...inputStyles, mb: 1 }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={() => setShowPassword(!showPassword)}
                                            edge="end"
                                            size="small"
                                        >
                                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            label="Confirm Password"
                            type={showConfirmPassword ? 'text' : 'password'}
                            fullWidth
                            variant="outlined"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            sx={{ ...inputStyles, mb: 1 }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle confirm password visibility"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            edge="end"
                                            size="small"
                                        >
                                            {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <p className="text-[0.7rem] text-gray-400 px-1">Min 8 chars, uppercase, and special symbol.</p>
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={loading}
                            sx={primaryBtnStyles}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Set Password'}
                        </Button>
                    </Box>
                ) : view === 'login' ? (
                    <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
                        <TextField
                            label="Password"
                            type={showPassword ? 'text' : 'password'}
                            fullWidth
                            variant="outlined"
                            autoFocus
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            sx={inputStyles}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={() => setShowPassword(!showPassword)}
                                            edge="end"
                                            size="small"
                                        >
                                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={loading}
                            sx={primaryBtnStyles}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Unlock Access'}
                        </Button>

                        <button
                            type="button"
                            onClick={() => setView('change-password')}
                            className="mt-2 text-xs text-gray-400 hover:text-secondary font-medium transition-colors"
                        >
                            Change Password
                        </button>
                    </Box>
                ) : (
                    <Box component="form" onSubmit={handleChangePassword} sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
                        <TextField
                            label="Current Password"
                            type={showOldPassword ? 'text' : 'password'}
                            fullWidth
                            variant="outlined"
                            required
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            sx={inputStyles}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle current password visibility"
                                            onClick={() => setShowOldPassword(!showOldPassword)}
                                            edge="end"
                                            size="small"
                                        >
                                            {showOldPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <TextField
                            label="New Password"
                            type={showPassword ? 'text' : 'password'}
                            fullWidth
                            variant="outlined"
                            required
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            sx={inputStyles}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle new password visibility"
                                            onClick={() => setShowPassword(!showPassword)}
                                            edge="end"
                                            size="small"
                                        >
                                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={loading}
                            sx={primaryBtnStyles}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Confirm Change'}
                        </Button>

                        <button
                            type="button"
                            onClick={() => setView('login')}
                            className="text-xs text-gray-400 hover:text-gray-600 font-medium"
                        >
                            Back to Login
                        </button>
                    </Box>
                )}
            </DialogContent>

            <DialogActions className="pb-4" />
        </Dialog >
    );
}
