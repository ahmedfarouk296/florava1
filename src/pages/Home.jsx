import { useState, useEffect } from 'react';
import {
    Container,
    Grid,
    Box,
    Typography,
    Button,
    CircularProgress,
    Paper,
    Stack,
    Fade,
    Grow,
    useTheme,
    useMediaQuery,
    Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SpaIcon from '@mui/icons-material/Spa';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import SectionWrapper from '../components/SectionWrapper';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../lib/products';
import processImg from '../assets/images/crafting_process.png';

// Styled components for enhanced visuals
const HeroSection = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #fff5f5 0%, #ffffff 100%)',
    borderRadius: theme.spacing(4),
    marginBottom: theme.spacing(4),
    padding: theme.spacing(4, 0, 6, 0),
    [theme.breakpoints.down('sm')]: {
        minHeight: '60vh',
        padding: theme.spacing(2, 0, 4, 0),
    },
}));

const ProcessImage = styled(Paper)(({ theme }) => ({
    position: 'relative',
    overflow: 'hidden',
    borderRadius: theme.spacing(3),
    boxShadow: theme.shadows[10],
    transition: 'transform 0.5s ease-in-out, box-shadow 0.5s ease-in-out',
    border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}30`,
    '&:hover': {
        transform: 'scale(1.02)',
        boxShadow: theme.shadows[20],
    },
    '& img': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        transition: 'transform 0.7s ease',
        '&:hover': {
            transform: 'scale(1.05)',
        },
    },
}));

const StatCard = styled(Paper)(({ theme }) => ({
    backgroundColor: '#ffffff',
    padding: theme.spacing(4, 3),
    borderRadius: theme.spacing(5),
    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
    border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}20`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minWidth: 140,
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 30px rgba(253, 164, 175, 0.15)',
    },
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(3, 2),
        minWidth: 120,
    },
}));

const LoadingContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh',
    width: '100%',
}));

const SectionContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    padding: theme.spacing(8, 0),
    scrollMarginTop: theme.spacing(8),
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(6, 0),
    },
}));

const SectionDivider = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing(2),
    margin: theme.spacing(4, 0, 2, 0),
    '& .line': {
        width: 60,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${theme.palette.brand?.pink || '#fda4af'}, transparent)`,
    },
    '& .icon': {
        color: theme.palette.brand?.pink || '#fda4af',
        opacity: 0.6,
        fontSize: '1.5rem',
    },
}));

const ScrollIndicator = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: theme.spacing(4),
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(1),
    color: theme.palette.brand?.pink || '#fda4af',
    animation: 'bounce 2s infinite',
    '@keyframes bounce': {
        '0%, 20%, 50%, 80%, 100%': {
            transform: 'translateX(-50%) translateY(0)',
        },
        '40%': {
            transform: 'translateX(-50%) translateY(-20px)',
        },
        '60%': {
            transform: 'translateX(-50%) translateY(-10px)',
        },
    },
    [theme.breakpoints.down('sm')]: {
        bottom: theme.spacing(2),
    },
}));

const SectionBadge = styled(Paper)(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(0.5, 2),
    borderRadius: theme.spacing(3),
    backgroundColor: 'rgba(253, 164, 175, 0.1)',
    border: `1px solid ${theme.palette.brand?.pink || '#fda4af'}30`,
    marginBottom: theme.spacing(2),
    '& .MuiSvgIcon-root': {
        fontSize: '1rem',
        color: theme.palette.brand?.pink || '#fda4af',
    },
    '& .MuiTypography-root': {
        fontSize: '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        color: theme.palette.brand?.pink || '#fda4af',
        textTransform: 'uppercase',
    },
}));

export default function Home() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products for Home:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchHomeData();
    }, []);

    const bestSellers = products.filter(p => p.is_best_seller);
    const trendingProduct = products.find(p => p.is_trending);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    if (loading) return (
        <LoadingContainer>
            <CircularProgress
                size={60}
                thickness={4}
                sx={{
                    color: theme.palette.brand?.pink || '#fda4af',
                }}
            />
        </LoadingContainer>
    );

    return (
        <Box component="main" sx={{ width: '100%', overflow: 'hidden' }}>
            {/* Hero Section - Full Screen */}
            <HeroSection id="hero">
                <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                    <Grid container spacing={isMobile ? 4 : 6}>
                        <Grid item xs={12}>
                            <Fade in timeout={1000}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <SectionBadge sx={{ mx: 'auto', mb: 3 }}>
                                        <LocalFloristIcon />
                                        <Typography>Welcome to Florava</Typography>
                                    </SectionBadge>

                                    <Typography
                                        variant="h1"
                                        sx={{
                                            fontFamily: '"Great Vibes", cursive',
                                            fontSize: { xs: '3.5rem', sm: '4.5rem', md: '5.5rem' },
                                            color: theme.palette.brand?.pink || '#fda4af',
                                            lineHeight: 1.1,
                                            mb: 2,
                                        }}
                                    >
                                        Handmade with Love
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        sx={{
                                            color: theme.palette.text.secondary,
                                            opacity: 0.8,
                                            fontStyle: 'italic',
                                            mb: 4,
                                            maxWidth: '600px',
                                            mx: 'auto',
                                        }}
                                    >
                                        Every petal tells a story
                                    </Typography>

                                    <Button
                                        variant="outlined"
                                        onClick={() => scrollToSection('about')}
                                        sx={{
                                            color: '#fda4af',
                                            borderColor: '#fda4af',
                                            borderRadius: 3,
                                            px: 4,
                                            py: 1.5,
                                            '&:hover': {
                                                borderColor: '#fda4af',
                                                backgroundColor: 'rgba(253, 164, 175, 0.1)',
                                            },
                                        }}
                                    >
                                        Discover Our Story
                                    </Button>
                                </Box>
                            </Fade>
                        </Grid>
                    </Grid>
                </Container>

                <ScrollIndicator>
                    <Typography variant="caption" sx={{ letterSpacing: '0.2em' }}>
                        SCROLL
                    </Typography>
                    <ArrowDownwardIcon />
                </ScrollIndicator>
            </HeroSection>

            {/* Section 1: About Our Craft */}
            <SectionContainer id="about" sx={{ backgroundColor: '#ffffff' }}>
                <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                    <SectionDivider>
                        <Box className="line" />
                        <LocalFloristIcon className="icon" />
                        <Box className="line" />
                    </SectionDivider>

                    <SectionWrapper
                        title="Our Craft"
                        subtitle="Every petal is twisted by hand using premium materials to create a flower that lasts a lifetime."
                    >
                        <Grid container spacing={4}>
                            <Grid item xs={12}>
                                <Grow in timeout={800}>
                                    <ProcessImage>
                                        <Box sx={{ aspectRatio: '16/9', width: '100%' }}>
                                            <img
                                                src={processImg}
                                                alt="Crafting process"
                                                loading="lazy"
                                            />
                                        </Box>
                                    </ProcessImage>
                                </Grow>
                            </Grid>

                            <Grid item xs={12}>
                                <Box sx={{
                                    textAlign: 'center',
                                    maxWidth: '800px',
                                    mx: 'auto',
                                    px: { xs: 2, sm: 4 }
                                }}>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: theme.palette.text.secondary,
                                            fontSize: { xs: '1rem', sm: '1.1rem' },
                                            lineHeight: 1.8,
                                            mb: 6,
                                        }}
                                    >
                                        We believe that the best gifts are the ones that never fade.
                                        Our artisan pipe cleaner flowers are meticulously crafted to
                                        bring color and joy to your space, permanently.
                                    </Typography>

                                    <Stack
                                        direction={{ xs: 'column', sm: 'row' }}
                                        spacing={3}
                                        justifyContent="center"
                                        alignItems="center"
                                    >
                                        <StatCard>
                                            <Typography
                                                variant="h3"
                                                sx={{
                                                    color: theme.palette.brand?.pink || '#fda4af',
                                                    fontWeight: 700,
                                                    fontSize: { xs: '2.5rem', sm: '3rem' },
                                                    lineHeight: 1,
                                                    mb: 1,
                                                }}
                                            >
                                                100%
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                sx={{
                                                    fontSize: '0.7rem',
                                                    fontWeight: 700,
                                                    letterSpacing: '0.2em',
                                                    color: theme.palette.text.secondary,
                                                    textTransform: 'uppercase',
                                                }}
                                            >
                                                Handmade
                                            </Typography>
                                        </StatCard>

                                        <StatCard>
                                            <SpaIcon
                                                sx={{
                                                    fontSize: { xs: '2.5rem', sm: '3rem' },
                                                    color: theme.palette.brand?.pink || '#fda4af',
                                                    mb: 1,
                                                }}
                                            />
                                            <Typography
                                                variant="caption"
                                                sx={{
                                                    fontSize: '0.7rem',
                                                    fontWeight: 700,
                                                    letterSpacing: '0.2em',
                                                    color: theme.palette.text.secondary,
                                                    textTransform: 'uppercase',
                                                }}
                                            >
                                                Everlasting
                                            </Typography>
                                        </StatCard>
                                    </Stack>
                                </Box>
                            </Grid>
                        </Grid>
                    </SectionWrapper>
                </Container>
            </SectionContainer>

            {/* Section 2: Best Sellers */}
            {bestSellers.length > 0 && (
                <SectionContainer id="best-sellers" sx={{ backgroundColor: 'rgba(249, 250, 251, 0.8)' }}>
                    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                        <SectionDivider>
                            <Box className="line" />
                            <FavoriteIcon className="icon" />
                            <Box className="line" />
                        </SectionDivider>

                        <SectionWrapper
                            title="Best Sellers"
                            subtitle="Our most loved arrangements, picked by floral enthusiasts around the world."
                        >
                            <Box sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: 'repeat(2, 1fr)',
                                    sm: 'repeat(2, 1fr)',
                                },
                                gap: {
                                    xs: 2,
                                    sm: 3,
                                    md: 4,
                                },
                                width: '100%',
                                maxWidth: '800px',
                                mx: 'auto',
                                px: { xs: 2, sm: 0 }
                            }}>
                                {bestSellers.map((product, index) => (
                                    <Grow
                                        in
                                        timeout={500 + index * 100}
                                        key={product.id}
                                    >
                                        <Box sx={{ height: '100%' }}>
                                            <ProductCard
                                                name={product.name}
                                                code={product.code}
                                                price={product.price}
                                                image={product.image_url}
                                                description={product.description}
                                                stock_status={product.stock_status}
                                            />
                                        </Box>
                                    </Grow>
                                ))}
                            </Box>

                            <Box sx={{ textAlign: 'center', mt: 4 }}>
                                <Button
                                    variant="text"
                                    onClick={() => scrollToSection('trending')}
                                    sx={{
                                        color: '#fda4af',
                                        '&:hover': {
                                            backgroundColor: 'rgba(253, 164, 175, 0.1)',
                                        },
                                    }}
                                >
                                    See What's Trending ↓
                                </Button>
                            </Box>
                        </SectionWrapper>
                    </Container>
                </SectionContainer>
            )}

            {/* Section 3: Trending Now */}
            {trendingProduct && (
                <SectionContainer id="trending" sx={{ backgroundColor: '#ffffff' }}>
                    <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
                        <SectionDivider>
                            <Box className="line" />
                            <SpaIcon className="icon" />
                            <Box className="line" />
                        </SectionDivider>

                        <SectionWrapper
                            title="Trending Now"
                            subtitle="Catch the latest highlights from our seasonal collections."
                        >
                            <Grid container justifyContent="center">
                                <Grid item xs={12} md={8} lg={6}>
                                    <Fade in timeout={1000}>
                                        <Box>
                                            <ProductCard
                                                image={trendingProduct.image_url}
                                                name={trendingProduct.name}
                                                code={trendingProduct.code}
                                                price={trendingProduct.price}
                                                description={trendingProduct.description}
                                                stock_status={trendingProduct.stock_status}
                                                highlighted={true}
                                            />
                                        </Box>
                                    </Fade>
                                </Grid>
                            </Grid>
                        </SectionWrapper>
                    </Container>
                </SectionContainer>
            )}

            {/* Decorative Footer with Back to Top */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                    py: 4,
                    backgroundColor: '#faf9f8',
                }}
            >
                <Button
                    variant="outlined"
                    onClick={() => scrollToSection('hero')}
                    sx={{
                        color: '#fda4af',
                        borderColor: '#fda4af',
                        borderRadius: 3,
                        px: 4,
                        '&:hover': {
                            borderColor: '#fda4af',
                            backgroundColor: 'rgba(253, 164, 175, 0.1)',
                        },
                    }}
                >
                    Back to Top
                </Button>

                <Box sx={{ display: 'flex', gap: 1, opacity: 0.5 }}>
                    {[1, 2, 3].map((i) => (
                        <FavoriteIcon
                            key={i}
                            sx={{
                                color: '#fda4af',
                                fontSize: '1.5rem',
                            }}
                        />
                    ))}
                </Box>

             
            </Box>
        </Box>
    );
}