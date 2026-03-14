import { Box, Container, Typography, IconButton, Stack, useTheme, useMediaQuery } from '@mui/material';
import { styled } from '@mui/material/styles';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CopyrightIcon from '@mui/icons-material/Copyright';

// TikTok Icon SVG as a styled component
const TikTokIcon = styled('svg')(({ theme }) => ({
    width: 18,
    height: 18,
    fill: 'currentColor',
    transition: 'transform 0.3s ease',
    '&:hover': {
        transform: 'scale(1.1)',
    },
}));

// Styled components
const FooterContainer = styled(Box)(({ theme }) => ({
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    padding: theme.spacing(4, 0, 3, 0), // Reduced padding
    marginTop: 'auto',
    borderTopLeftRadius: theme.spacing(3), // Smaller radius
    borderTopRightRadius: theme.spacing(3),
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 -10px 30px rgba(0,0,0,0.1)', // Lighter shadow
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(3, 0, 2, 0),
        borderTopLeftRadius: theme.spacing(2),
        borderTopRightRadius: theme.spacing(2),
    },
}));

const TextureOverlay = styled(Box)({
    position: 'absolute',
    inset: 0,
    opacity: 0.02, // More subtle
    pointerEvents: 'none',
    backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")',
    backgroundRepeat: 'repeat',
});

const BrandIcon = styled(Box)(({ theme }) => ({
    width: 40, // Smaller
    height: 40,
    borderRadius: theme.spacing(1.5),
    backgroundColor: 'rgba(232, 61, 109, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(1),
    border: '1px solid rgba(232, 61, 109, 0.2)',
    transition: 'transform 0.3s ease',
    '&:hover': {
        transform: 'translateY(-2px)',
    },
}));

const SocialIconButton = styled(IconButton)(({ theme }) => ({
    width: 36, // Smaller
    height: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#ffffff',
    transition: 'all 0.3s ease',
    '&:hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: '#fda4af',
        color: '#fda4af',
        transform: 'translateY(-2px)',
    },
}));

const ContactItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    color: theme.palette.grey[400],
    fontSize: '0.8rem', // Smaller
    transition: 'color 0.3s ease',
    '&:hover': {
        color: '#fda4af',
    },
    '& .MuiSvgIcon-root': {
        fontSize: '1rem', // Smaller
        color: '#fda4af',
    },
}));

const DevByLink = styled('a')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: theme.spacing(0.25),
    textDecoration: 'none',
    transition: 'transform 0.3s ease',
    '&:hover': {
        transform: 'scale(1.05)',
    },
    [theme.breakpoints.down('sm')]: {
        alignItems: 'center',
    },
}));

export default function Footer() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <FooterContainer>
            <TextureOverlay />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
                <Stack spacing={3} alignItems="center"> {/* Reduced spacing */}

                    {/* Brand Section - More Compact */}
                    <Stack spacing={1} alignItems="center">
                        <BrandIcon>
                            <LocalFloristIcon sx={{ color: '#fda4af', fontSize: 24 }} />
                        </BrandIcon>

                        <Typography
                            variant="h4"
                            sx={{
                                fontFamily: '"Great Vibes", cursive',
                                fontSize: { xs: '2rem', sm: '2.2rem' },
                                color: '#ffffff',
                                lineHeight: 1.2,
                            }}
                        >
                            Florava
                        </Typography>

                        <Typography
                            variant="caption"
                            sx={{
                                color: theme.palette.grey[500],
                                maxWidth: 260,
                                textAlign: 'center',
                                fontStyle: 'italic',
                                fontSize: '0.7rem',
                                lineHeight: 1.5,
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                pb: 1.5,
                            }}
                        >
                            Handcrafted flowers that capture nature's beauty
                        </Typography>
                    </Stack>

                    {/* Contact Info - Compact Row */}
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={{ xs: 1.5, sm: 3 }}
                        alignItems="center"
                        justifyContent="center"
                        flexWrap="wrap"
                    >
                        <ContactItem>
                            <LocationOnIcon />
                            <Typography variant="caption">Alexandria, Egypt</Typography>
                        </ContactItem>

                        <ContactItem>
                            <PhoneIcon />
                            <Typography variant="caption">+20 123 456 7890</Typography>
                        </ContactItem>

                        <ContactItem>
                            <EmailIcon />
                            <Typography variant="caption">hello@florava.com</Typography>
                        </ContactItem>
                    </Stack>

                    {/* Social Hub - Compact */}
                    <Stack spacing={1} alignItems="center">
                        <Typography
                            variant="caption"
                            sx={{
                                fontSize: '0.55rem',
                                fontWeight: 700,
                                letterSpacing: '0.3em',
                                color: theme.palette.grey[600],
                                textTransform: 'uppercase',
                            }}
                        >
                            Follow Our Story
                        </Typography>

                        <Stack direction="row" spacing={1.5}>
                            <SocialIconButton
                                component="a"
                                href="https://www.instagram.com/florava.eg?igsh=MWVtNG9ycWt6ZnU3dQ=="
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                            >
                                <InstagramIcon sx={{ fontSize: '1rem' }} />
                            </SocialIconButton>

                            <SocialIconButton
                                component="a"
                                href="https://www.tiktok.com/@florava76?_r=1&_t=ZS-94YVKBuZdrR"
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                sx={{
                                    '&:hover': {
                                        color: '#000000',
                                        borderColor: '#000000',
                                    },
                                }}
                            >
                                <TikTokIcon viewBox="0 0 24 24">
                                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13 5.35.14 10.71-1.4 15.9-1.24 4.39-5.18 7.55-9.69 7.59-4.32.04-8.49-3.04-9.33-7.27C-2.45 19.34.61 13.9 5.35 12.5c.34-.1.69-.18 1.04-.24v4.08c-1.35.21-2.58.98-3.19 2.21-.9 1.83-.24 4.32 1.48 5.32 1.44.83 3.4.63 4.54-.53.79-.8 1.14-1.93 1.11-3.04-.04-4.23-.01-8.46-.01-12.69-.01-2.52.01-5.04-.01-7.56.09-.16.27-.08.38-.11z" />
                                </TikTokIcon>
                            </SocialIconButton>
                        </Stack>
                    </Stack>

                    {/* Footer Bar - Compact */}
                    <Box
                        sx={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 2,
                            pt: 1,
                            borderTop: '1px solid rgba(255,255,255,0.05)',
                        }}
                    >
                        <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: theme.palette.grey[700],
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.5,
                                    fontSize: '0.6rem',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                <CopyrightIcon sx={{ fontSize: '0.7rem' }} />
                                {new Date().getFullYear()} Florava · Artisan Florals
                            </Typography>
                        </Box>

                        <DevByLink
                            href="https://www.instagram.com/vivido.eg?igsh=MWw1bDNrbXFia3E3cg=="
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Typography
                                variant="caption"
                                sx={{
                                    color: theme.palette.grey[600],
                                    fontSize: '0.5rem',
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                }}
                            >
                                Developed by
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <FavoriteIcon
                                    sx={{
                                        fontSize: '0.6rem',
                                        color: '#fda4af',
                                        opacity: 0.5,
                                    }}
                                />
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontWeight: 700,
                                        letterSpacing: '0.1em',
                                        color: theme.palette.grey[400],
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    Vivido.eg
                                </Typography>
                            </Box>
                        </DevByLink>
                    </Box>

                    {/* Minimal Decorative Element */}
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 0.5,
                            opacity: 0.2,
                        }}
                    >
                        <FavoriteIcon sx={{ color: '#fda4af', fontSize: '0.6rem' }} />
                        <FavoriteIcon sx={{ color: '#fda4af', fontSize: '0.6rem' }} />
                    </Box>
                </Stack>
            </Container>
        </FooterContainer>
    );
}