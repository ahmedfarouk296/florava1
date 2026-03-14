import { useState } from 'react';
import {
    Container,
    Box,
    Typography,
    Button,
    Paper,
    Stack,
    Fade,
    Grow,
    useTheme,
    useMediaQuery,
    Divider,
    IconButton,
    Link
} from '@mui/material';
import { styled } from '@mui/material/styles';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SendIcon from '@mui/icons-material/Send';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SectionWrapper from '../components/SectionWrapper';

// Simple TikTok Icon SVG
const TikTokIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13 5.35.14 10.71-1.4 15.9-1.24 4.39-5.18 7.55-9.69 7.59-4.32.04-8.49-3.04-9.33-7.27C-2.45 19.34.61 13.9 5.35 12.5c.34-.1.69-.18 1.04-.24v4.08c-1.35.21-2.58.98-3.19 2.21-.9 1.83-.24 4.32 1.48 5.32 1.44.83 3.4.63 4.54-.53.79-.8 1.14-1.93 1.11-3.04-.04-4.23-.01-8.46-.01-12.69-.01-2.52.01-5.04-.01-7.56.09-.16.27-.08.38-.11z" />
    </svg>
);

// Styled components matching the Home/Flowers pages
const PageHeader = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    padding: theme.spacing(4, 0, 2, 0),
    textAlign: 'center',
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(2, 0, 1, 0),
    },
}));

const SectionContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    padding: theme.spacing(6, 0),
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(4, 0),
    },
}));

const SocialCard = styled(Paper)(({ theme }) => ({
    backgroundColor: '#ffffff',
    padding: theme.spacing(4, 3),
    borderRadius: theme.spacing(4),
    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
    border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}20`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 30px rgba(226, 192, 192, 0.15)',
    },
}));

const SocialIconButton = styled(IconButton)(({ theme }) => ({
    width: 64,
    height: 64,
    backgroundColor: '#ffffff',
    boxShadow: theme.shadows[3],
    border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}30`,
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
        transform: 'scale(1.1)',
        boxShadow: theme.shadows[6],
        backgroundColor: '#ffffff',
    },
    [theme.breakpoints.down('sm')]: {
        width: 56,
        height: 56,
    },
}));

const LocationCard = styled(Paper)(({ theme }) => ({
    backgroundColor: '#ffffff',
    padding: theme.spacing(4),
    borderRadius: theme.spacing(4),
    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
    border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}20`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    maxWidth: 400,
    margin: '0 auto',
}));

const DecorativeDivider = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(1),
    '& span': {
        width: 40,
        height: 2,
        backgroundColor: theme.palette.brand?.pink || '#fda4af',
        opacity: 0.3,
        borderRadius: theme.shape.borderRadius,
    },
}));

export default function Contact() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const whatsappNumber = "201234567890";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Florava! I'm interested in your handcrafted flowers.")}`;

    return (
        <Box component="main" sx={{ width: '100%', overflow: 'hidden' }}>
            <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>

                {/* Page Header */}
                <PageHeader>
                    <Fade in timeout={1000}>
                        <Box>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontFamily: '"Great Vibes", cursive',
                                    fontSize: { xs: '3rem', sm: '3.5rem', md: '4rem' },
                                    color: theme.palette.brand?.pink || '#fda4af',
                                    lineHeight: 1.1,
                                    mb: 1,
                                }}
                            >
                                Connect With Us
                            </Typography>
                            <DecorativeDivider>
                                <span />
                                <span style={{ width: 60 }} />
                                <span />
                            </DecorativeDivider>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: theme.palette.text.secondary,
                                    fontWeight: 400,
                                    fontSize: { xs: '1rem', sm: '1.1rem' },
                                    maxWidth: '600px',
                                    mx: 'auto',
                                    px: 2,
                                }}
                            >
                                Reach out to us on social media or send us a direct message on WhatsApp.
                            </Typography>
                        </Box>
                    </Fade>
                </PageHeader>

                {/* Main Content */}
                <SectionContainer>
                    <Stack spacing={6} alignItems="center">

                        {/* Social Hub Section */}
                        <Grow in timeout={600}>
                            <SocialCard>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        letterSpacing: '0.3em',
                                        color: theme.palette.text.secondary,
                                        mb: 2,
                                    }}
                                >
                                    Follow Our Journey
                                </Typography>

                                <Stack direction="row" spacing={3} justifyContent="center">
                                    <Link
                                        href="https://www.instagram.com/florava.eg?igsh=MWVtNG9ycWt6ZnU3dQ=="
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="none"
                                    >
                                        <SocialIconButton>
                                            <InstagramIcon sx={{ color: '#fda4af' }} />
                                        </SocialIconButton>
                                    </Link>

                                    <Link
                                        href="https://www.tiktok.com/@florava76?_r=1&_t=ZS-94YVKBuZdrR"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="none"
                                    >
                                        <SocialIconButton>
                                            <Box sx={{ color: '#1e293b' }}>
                                                <TikTokIcon />
                                            </Box>
                                        </SocialIconButton>
                                    </Link>
                                </Stack>
                            </SocialCard>
                        </Grow>

                        {/* WhatsApp Section */}
                        <Grow in timeout={800}>
                            <SocialCard>
                                <Typography
                                    variant="overline"
                                    sx={{
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        letterSpacing: '0.3em',
                                        color: theme.palette.text.secondary,
                                        mb: 2,
                                    }}
                                >
                                    Direct Inquiry
                                </Typography>

                                <Button
                                    variant="contained"
                                    startIcon={<WhatsAppIcon />}
                                    endIcon={<SendIcon />}
                                    href={whatsappUrl}
                                    target="_blank"
                                    fullWidth
                                    sx={{
                                        backgroundColor: '#25D366',
                                        borderRadius: '40px',
                                        padding: isMobile ? '12px 24px' : '16px 40px',
                                        textTransform: 'none',
                                        fontSize: isMobile ? '0.9rem' : '1rem',
                                        fontWeight: 600,
                                        border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}`,
                                        boxShadow: '0 10px 25px -5px rgba(37, 211, 102, 0.3)',
                                        '&:hover': {
                                            backgroundColor: '#1eb956',
                                            boxShadow: '0 15px 30px -5px rgba(37, 211, 102, 0.4)',
                                            transform: 'translateY(-2px)',
                                        },
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    Send Message via WhatsApp
                                </Button>
                            </SocialCard>
                        </Grow>

                        {/* Decorative Divider */}
                        <Box sx={{ width: '100%', maxWidth: 300, my: 2 }}>
                            <Divider sx={{
                                '&::before, &::after': {
                                    borderColor: '#fda4af',
                                    opacity: 0.2,
                                }
                            }}>
                                <FavoriteIcon
                                    sx={{
                                        color: '#fda4af',
                                        fontSize: '1.2rem',
                                        opacity: 0.5,
                                    }}
                                />
                            </Divider>
                        </Box>

                        {/* Location Section */}
                        <Grow in timeout={1000}>
                            <LocationCard>
                                <Box
                                    sx={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: '50%',
                                        backgroundColor: '#fdf2f2',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        mb: 2,
                                        border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}30`,
                                    }}
                                >
                                    <LocationOnIcon
                                        sx={{
                                            color: theme.palette.brand?.pink || '#fda4af',
                                            fontSize: '2rem',
                                        }}
                                    />
                                </Box>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                        color: '#0f172a',
                                        mb: 1,
                                    }}
                                >
                                    Our Workshop
                                </Typography>

                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: theme.palette.text.secondary,
                                        mb: 2,
                                    }}
                                >
                                    Alexandria, Egypt
                                </Typography>

                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: theme.palette.text.disabled,
                                        fontSize: '0.7rem',
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    Visit us by appointment only
                                </Typography>
                            </LocationCard>
                        </Grow>
                    </Stack>
                </SectionContainer>

                {/* Decorative Footer - Matching other pages */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        py: 4,
                        opacity: 0.5,
                    }}
                >
                    <FavoriteIcon
                        sx={{
                            color: theme.palette.brand?.pink || '#fda4af',
                            fontSize: '2rem',
                        }}
                    />
                </Box>
            </Container>
        </Box>
    );
}