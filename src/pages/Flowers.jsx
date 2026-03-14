import { useState, useEffect } from 'react';
import {
    Container,
    Box,
    Typography,
    CircularProgress,
    Fade,
    Grow,
    useTheme,
    useMediaQuery
} from '@mui/material';
import { styled } from '@mui/material/styles';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import SectionWrapper from '../components/SectionWrapper';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../lib/products';

// Styled components matching Home page style
const PageHeader = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    padding: theme.spacing(4, 0, 2, 0),
    textAlign: 'center',
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(2, 0, 1, 0),
    },
}));

const LoadingContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh',
    width: '100%',
}));

const ProductsGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: theme.spacing(3),
    width: '100%',
    padding: theme.spacing(2, 0, 4, 0),
    [theme.breakpoints.down('sm')]: {
        gap: theme.spacing(2),
        padding: theme.spacing(1, 0, 3, 0),
    },
}));

const SectionContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    padding: theme.spacing(6, 0),
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(4, 0),
    },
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

export default function Flowers() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFlowers = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error('Error fetching flowers:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFlowers();
    }, []);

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
            <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>

                {/* Page Header with Animation */}
                <PageHeader>
                    <Fade in timeout={1000}>
                        <Box>
                            <LocalFloristIcon
                                sx={{
                                    fontSize: { xs: '3rem', sm: '4rem' },
                                    color: theme.palette.brand?.pink || '#fda4af',
                                    opacity: 0.8,
                                    mb: 1,
                                }}
                            />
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
                                Our Collection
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
                                Browse our full gallery of handcrafted everlasting blooms.
                            </Typography>
                        </Box>
                    </Fade>
                </PageHeader>

                {/* Products Section */}
                <SectionContainer>
                    <Fade in timeout={800}>
                        <Box sx={{ width: '100%' }}>
                            {products.length > 0 ? (
                                <ProductsGrid>
                                    {products.map((product, index) => (
                                        <Grow
                                            in
                                            timeout={500 + (index * 50)}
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
                                </ProductsGrid>
                            ) : (
                                <Box
                                    sx={{
                                        textAlign: 'center',
                                        py: 8,
                                        px: 2,
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: theme.palette.text.secondary,
                                            mb: 2,
                                        }}
                                    >
                                        No products found
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: theme.palette.text.disabled,
                                        }}
                                    >
                                        Check back soon for our latest arrangements
                                    </Typography>
                                </Box>
                            )}
                        </Box>
                    </Fade>
                </SectionContainer>

                {/* Decorative Footer - Matching Home page */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        py: 4,
                        opacity: 0.5,
                    }}
                >
                    <LocalFloristIcon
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