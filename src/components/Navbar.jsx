import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import logo from '../images/logo.PNG';
import AdminLoginModal from './AdminLoginModal';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [adminModalOpen, setAdminModalOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdminLoggedIn') === 'true');
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        // Update admin state when location changes or on mount
        setIsAdmin(localStorage.getItem('isAdminLoggedIn') === 'true');
    }, [location]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { title: 'Home', path: '/' },
        { title: 'Flowers', path: '/flowers' },
        { title: 'Contact', path: '/contact' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('isAdminLoggedIn');
        setIsAdmin(false);
        setDrawerOpen(false);
        navigate('/');
    };

    return (
        <nav
            className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? 'glass bg-white/90 border-b border-gray-100/50 py-1 shadow-sm'
                : 'bg-white py-2 border-b border-transparent'
                }`}
        >
            <div className="max-w-xl mx-auto flex items-center justify-between px-4 h-16">
                {/* Hamburger Menu - Expert Pink */}
                <div className="w-12 flex justify-start">
                    <IconButton
                        onClick={() => setDrawerOpen(true)}
                        aria-label="menu"
                        sx={{
                            color: '#fda4af',
                            padding: '10px',
                            '&:hover': {
                                backgroundColor: 'rgba(253, 164, 175, 0.08)',
                                transform: 'scale(1.05)',
                            },
                            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                    >
                        <MenuIcon fontSize="medium" />
                    </IconButton>
                </div>

                {/* Center Logo & Admin Badge */}
                <div className="flex-1 flex flex-col items-center justify-center">
                    <Link to="/" className="flex flex-col items-center">
                        <img
                            src={logo}
                            alt="Florava Luxury Logo"
                            className="h-9 w-auto max-w-[130px] object-contain transition-all duration-500 hover:scale-105 active:scale-95 cursor-pointer"
                        />
                        {isAdmin && (
                            <span className="text-[10px] font-black text-brand-pink tracking-[0.2em] uppercase mt-0.5 animate-pulse">
                                • Admin •
                            </span>
                        )}
                    </Link>
                </div>

                {/* Admin Login Button - Hidden if logged in */}
                <div className="w-12 flex justify-end">
                    {!isAdmin && (
                        <IconButton
                            onClick={() => setAdminModalOpen(true)}
                            aria-label="admin login"
                            sx={{
                                color: '#1e293b',
                                padding: '10px',
                                border: '1px solid #fda4af',
                                borderRadius: '12px',
                                '&:hover': {
                                    backgroundColor: 'rgba(253, 164, 175, 0.05)',
                                    color: '#fda4af',
                                    borderColor: '#fda4af',
                                    transform: 'scale(1.05)',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            <AccountCircleOutlinedIcon fontSize="small" />
                        </IconButton>
                    )}
                </div>
            </div>

            {/* Navigation Drawer */}
            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                PaperProps={{
                    sx: {
                        width: '240px',
                        height: 'auto',
                        top: '80px',
                        left: '16px',
                        borderRadius: '32px',
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                        border: '1px solid rgba(253, 164, 175, 0.1)',
                        padding: '12px',
                        overflow: 'hidden'
                    }
                }
                }
            >
                <div className="flex flex-col gap-2">
                    <List className="space-y-2">
                        {navLinks.map((link) => (
                            <ListItem
                                key={link.title}
                                disablePadding
                                onClick={() => setDrawerOpen(false)}
                            >
                                <Link
                                    to={link.path}
                                    className={`w-full py-4 px-6 text-center text-lg font-medium tracking-wide rounded-2xl transition-all duration-300 ${location.pathname === link.path
                                        ? 'bg-brand-pink text-white shadow-lg shadow-brand-pink/20'
                                        : 'text-gray-900 hover:bg-brand-pink/5 hover:text-brand-pink'
                                        }`}
                                >
                                    {link.title}
                                </Link>
                            </ListItem>
                        ))}
                        {isAdmin && (
                            <ListItem disablePadding onClick={() => setDrawerOpen(false)}>
                                <Link
                                    to="/admin"
                                    className={`w-full py-4 px-6 text-center text-lg font-bold tracking-widest rounded-2xl transition-all duration-300 border-2 border-dashed ${location.pathname === '/admin'
                                        ? 'bg-brand-pink text-white border-brand-pink'
                                        : 'text-brand-pink border-brand-pink/20 hover:bg-brand-pink/5'
                                        }`}
                                >
                                    EDITOR
                                </Link>
                            </ListItem>
                        )}
                        {isAdmin && (
                            <ListItem disablePadding onClick={handleLogout}>
                                <button
                                    className="w-full py-4 px-6 text-center text-lg font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    Logout
                                </button>
                            </ListItem>
                        )}
                    </List>
                </div>
            </Drawer>

            <AdminLoginModal
                open={adminModalOpen}
                onClose={() => setAdminModalOpen(false)}
            />
        </nav>
    );
}
