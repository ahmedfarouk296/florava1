import { useState, useEffect } from 'react';
import {
    Container,
    Box,
    Typography,
    Button,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Switch,
    FormControlLabel,
    CircularProgress,
    Paper,
    Stack,
    Fade,
    Grow,
    useTheme,
    useMediaQuery,
    Chip,
    Alert,
    Snackbar
} from '@mui/material';
import { styled } from '@mui/material/styles';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import SectionWrapper from '../components/SectionWrapper';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../lib/products';
import { uploadImage, deleteImageFromStorage } from '../utils/uploadImage';

// Styled components matching the Home/Flowers/Contact pages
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

const StyledCard = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(3),
    borderRadius: '24px',
    border: '1px solid rgba(253, 164, 175, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
        boxShadow: '0 12px 24px rgba(253, 164, 175, 0.15)',
        borderColor: 'rgba(253, 164, 175, 0.3)',
    }
}));

const ProductCard = styled(Paper)(({ theme }) => ({
    backgroundColor: '#ffffff',
    padding: theme.spacing(2.5),
    borderRadius: theme.spacing(3),
    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
    border: `1px solid rgba(253, 164, 175, 0.1)`,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    transition: 'all 0.3s ease',
    '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 12px 30px rgba(253, 164, 175, 0.15)',
        borderColor: '#fda4af',
    },
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(1.5),
        gap: theme.spacing(1.5),
    },
}));

const ProductImage = styled(Box)(({ theme }) => ({
    width: 80,
    height: 80,
    borderRadius: theme.spacing(2),
    overflow: 'hidden',
    backgroundColor: '#faf9f8',
    border: `1px solid rgba(253, 164, 175, 0.1)`,
    flexShrink: 0,
    [theme.breakpoints.down('sm')]: {
        width: 60,
        height: 60,
    },
}));

const StatusChip = styled(Chip)(({ theme, status }) => ({
    height: 24,
    fontSize: '0.7rem',
    fontWeight: 700,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    borderRadius: '12px',
    ...(status === 'best_seller' && {
        backgroundColor: '#fdf2f2',
        color: '#fda4af',
        border: '1px solid #fda4af',
    }),
    ...(status === 'trending' && {
        backgroundColor: '#e8f0fe',
        color: '#3b82f6',
        border: '1px solid #3b82f6',
    }),
    ...(status === 'new' && {
        backgroundColor: '#f0fdf4',
        color: '#22c55e',
        border: '1px solid #22c55e',
    }),
    ...(status === 'out_of_stock' && {
        backgroundColor: '#fef2f2',
        color: '#ef4444',
        border: '1px solid #ef4444',
    }),
}));

const AddButton = styled(Button)(({ theme }) => ({
    backgroundColor: '#fda4af',
    borderRadius: '16px',
    padding: '12px 24px',
    textTransform: 'none',
    fontWeight: 600,
    fontSize: '0.9rem',
    boxShadow: '0 8px 16px rgba(253, 164, 175, 0.2)',
    '&:hover': {
        backgroundColor: '#fb7185',
        transform: 'translateY(-2px)',
        boxShadow: '0 12px 20px rgba(253, 164, 175, 0.3)',
    },
    transition: 'all 0.3s ease',
}));

const StyledDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiPaper-root': {
        borderRadius: theme.spacing(4),
        padding: theme.spacing(1),
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
    },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
    '& .MuiOutlinedInput-root': {
        borderRadius: theme.spacing(2),
        backgroundColor: '#F9FAFB',
        transition: 'all 0.2s ease',
        '& fieldset': {
            borderColor: '#E5E7EB',
        },
        '&:hover fieldset': {
            borderColor: '#fda4af',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#fda4af',
            borderWidth: '2px',
        },
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: '#fda4af',
    },
}));

const UploadArea = styled(Box)(({ hasImage }) => ({
    width: '100%',
    height: '180px',
    borderRadius: '20px',
    border: `2px dashed ${hasImage ? '#fda4af' : 'rgba(253, 164, 175, 0.3)'}`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    cursor: 'pointer',
    backgroundColor: hasImage ? 'white' : 'rgba(253, 164, 175, 0.03)',
    transition: 'all 0.3s ease',
    '&:hover': {
        borderColor: '#fda4af',
        backgroundColor: 'rgba(253, 164, 175, 0.08)',
    },
}));

const StatusButton = styled(Button)(({ theme, active }) => ({
    borderRadius: theme.spacing(1.5),
    textTransform: 'capitalize',
    fontSize: '0.8rem',
    padding: theme.spacing(1),
    fontWeight: 600,
    borderColor: active ? '#fda4af' : '#E5E7EB',
    backgroundColor: active ? '#fda4af' : 'transparent',
    color: active ? 'white' : '#64748b',
    '&:hover': {
        backgroundColor: active ? '#fb7185' : '#f9fafb',
        borderColor: '#fda4af',
    },
    transition: 'all 0.2s ease',
}));

const EmptyState = styled(Paper)(({ theme }) => ({
    textAlign: 'center',
    padding: theme.spacing(8, 4),
    backgroundColor: '#faf9f8',
    borderRadius: theme.spacing(4),
    border: `2px dashed ${theme.palette.brand?.pink || '#fda4af'}20`,
    width: '100%',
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

export default function AdminDashboard() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        price: '',
        description: '',
        is_best_seller: false,
        is_trending: false,
        stock_status: 'available',
        image_url: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
            showSnackbar('Error fetching products', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showSnackbar = (message, severity = 'success') => {
        setSnackbar({ open: true, message, severity });
    };

    const handleOpen = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setFormData({ ...product });
        } else {
            setEditingProduct(null);
            setFormData({
                name: '',
                code: '',
                price: '',
                description: '',
                is_best_seller: false,
                is_trending: false,
                stock_status: 'available',
                image_url: ''
            });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setImageFile(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);
        try {
            let finalImageUrl = formData.image_url;

            if (imageFile) {
                const uploadedUrl = await uploadImage(imageFile);
                if (!uploadedUrl) {
                    throw new Error('Image upload failed. Please check your storage settings.');
                }
                finalImageUrl = uploadedUrl;
            }

            const { id, created_at, ...updateData } = { ...formData, image_url: finalImageUrl };

            if (editingProduct) {
                // If a new image was uploaded, delete the old one from storage
                if (imageFile && editingProduct.image_url) {
                    await deleteImageFromStorage(editingProduct.image_url);
                }
                await updateProduct(editingProduct.id, updateData);
                showSnackbar('Product updated successfully!');
            } else {
                await createProduct(updateData);
                showSnackbar('Product created successfully!');
            }

            fetchProducts();
            handleClose();
        } catch (error) {
            console.error('Error saving product:', error);
            showSnackbar(`Failed to save product: ${error.message}`, 'error');
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (product) => {
        if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
            try {
                // Delete from storage first if image exists
                if (product.image_url) {
                    await deleteImageFromStorage(product.image_url);
                }
                await deleteProduct(product.id);
                fetchProducts();
                showSnackbar('Product deleted successfully!');
            } catch (error) {
                console.error('Error deleting product:', error);
                showSnackbar('Error deleting product', 'error');
            }
        }
    };

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <CircularProgress sx={{ color: '#fda4af' }} />
        </Box>
    );

    return (
        <Box component="main" sx={{ width: '100%', overflow: 'hidden', pb: 8 }}>
            <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>

                {/* Page Header */}
                <PageHeader>
                    <Fade in timeout={1000}>
                        <Box>
                            <InventoryIcon
                                sx={{
                                    fontSize: { xs: '3rem', sm: '4rem' },
                                    color: '#fda4af',
                                    opacity: 0.8,
                                    mb: 1,
                                }}
                            />
                            <Typography
                                variant="h1"
                                sx={{
                                    fontFamily: '"Great Vibes", cursive',
                                    fontSize: { xs: '3rem', sm: '3.5rem', md: '4rem' },
                                    color: '#fda4af',
                                    lineHeight: 1.1,
                                    mb: 1,
                                }}
                            >
                                Admin Dashboard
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
                                Manage your flower collection and highlight features.
                            </Typography>
                        </Box>
                    </Fade>
                </PageHeader>

                {/* Main Content */}
                <SectionContainer>
                    <Stack spacing={4} alignItems="center">

                        {/* Add Button */}
                        <Grow in timeout={600}>
                            <AddButton
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={() => handleOpen()}
                                sx={{ px: isMobile ? 4 : 6 }}
                            >
                                Add New Flower
                            </AddButton>
                        </Grow>

                        {/* Products List */}
                        <Box sx={{ width: '100%', maxWidth: '800px', mx: 'auto' }}>
                            <Stack spacing={2}>
                                {products.map((product, index) => (
                                    <Grow
                                        in
                                        timeout={500 + (index * 100)}
                                        key={product.id}
                                    >
                                        <ProductCard>
                                            <ProductImage>
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                    }}
                                                />
                                            </ProductImage>

                                            <Box sx={{ flex: 1 }}>
                                                <Typography
                                                    variant="h6"
                                                    sx={{
                                                        fontWeight: 700,
                                                        color: '#0f172a',
                                                        fontSize: { xs: '1rem', sm: '1.1rem' },
                                                        mb: 0.5,
                                                    }}
                                                >
                                                    {product.name}
                                                </Typography>

                                                <Typography
                                                    variant="caption"
                                                    sx={{
                                                        color: '#94a3b8',
                                                        fontWeight: 600,
                                                        letterSpacing: '0.05em',
                                                        display: 'block',
                                                        mb: 1,
                                                    }}
                                                >
                                                    {product.code} • ${product.price}
                                                </Typography>

                                                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                                    {product.is_best_seller && (
                                                        <StatusChip
                                                            status="best_seller"
                                                            label="Best Seller"
                                                            size="small"
                                                        />
                                                    )}
                                                    {product.is_trending && (
                                                        <StatusChip
                                                            status="trending"
                                                            label="Trending"
                                                            size="small"
                                                        />
                                                    )}
                                                    {product.stock_status === 'new' && (
                                                        <StatusChip
                                                            status="new"
                                                            label="New"
                                                            size="small"
                                                        />
                                                    )}
                                                    {product.stock_status === 'out_of_stock' && (
                                                        <StatusChip
                                                            status="out_of_stock"
                                                            label="Out of Stock"
                                                            size="small"
                                                        />
                                                    )}
                                                </Box>
                                            </Box>

                                            <Box sx={{ display: 'flex', gap: 1 }}>
                                                <IconButton
                                                    onClick={() => handleOpen(product)}
                                                    sx={{
                                                        color: '#fda4af',
                                                        bgcolor: '#fdf2f2',
                                                        '&:hover': { bgcolor: '#fce4e4' },
                                                        width: 36,
                                                        height: 36,
                                                    }}
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    onClick={() => handleDelete(product)}
                                                    sx={{
                                                        color: '#94a3b8',
                                                        '&:hover': { color: '#ef4444', bgcolor: '#fef2f2' },
                                                        width: 36,
                                                        height: 36,
                                                    }}
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </ProductCard>
                                    </Grow>
                                ))}

                                {products.length === 0 && (
                                    <Fade in timeout={800}>
                                        <EmptyState>
                                            <LocalFloristIcon
                                                sx={{
                                                    fontSize: '4rem',
                                                    color: '#fda4af',
                                                    opacity: 0.5,
                                                    mb: 2,
                                                }}
                                            />
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    color: '#64748b',
                                                    fontWeight: 500,
                                                    mb: 1,
                                                }}
                                            >
                                                No flowers in the collection yet
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: '#94a3b8',
                                                }}
                                            >
                                                Click the button above to add your first flower
                                            </Typography>
                                        </EmptyState>
                                    </Fade>
                                )}
                            </Stack>
                        </Box>
                    </Stack>
                </SectionContainer>

                {/* Add/Edit Dialog */}
                <StyledDialog
                    open={open}
                    onClose={handleClose}
                    fullWidth
                    maxWidth="xs"
                >
                    <DialogTitle sx={{ pt: 4, pb: 1, textAlign: 'center' }}>
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 700,
                                color: '#0f172a',
                                mb: 0.5,
                            }}
                        >
                            {editingProduct ? 'Edit Flower' : 'Add New Flower'}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: '#64748b' }}
                        >
                            {editingProduct ? 'Update product information' : 'Create a new everlasting bloom'}
                        </Typography>
                    </DialogTitle>

                    <Box component="form" onSubmit={handleSubmit}>
                        <DialogContent sx={{ px: 3, py: 2 }}>
                            <Stack spacing={2.5}>
                                <StyledTextField
                                    label="Flower Name"
                                    fullWidth
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />

                                <StyledTextField
                                    label="Product Code (SKU)"
                                    fullWidth
                                    required
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                />

                                <StyledTextField
                                    label="Price ($)"
                                    type="number"
                                    inputProps={{ step: "0.01" }}
                                    fullWidth
                                    required
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                />

                                <StyledTextField
                                    label="Description"
                                    multiline
                                    rows={3}
                                    fullWidth
                                    value={formData.description || ''}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />

                                {/* Image Upload */}
                                <UploadArea>
                                    <input
                                        accept="image/*"
                                        style={{ display: 'none' }}
                                        id="image-upload"
                                        type="file"
                                        onChange={(e) => setImageFile(e.target.files[0])}
                                    />
                                    <label htmlFor="image-upload" style={{ width: '100%' }}>
                                        <Button
                                            component="span"
                                            fullWidth
                                            startIcon={<CloudUploadIcon />}
                                            sx={{
                                                textTransform: 'none',
                                                color: '#fda4af',
                                                fontWeight: 600,
                                                borderRadius: '12px',
                                                '&:hover': { bgcolor: '#fdf2f2' }
                                            }}
                                        >
                                            {imageFile ? imageFile.name : (formData.image_url ? 'Change Image' : 'Upload Product Image')}
                                        </Button>
                                    </label>

                                    {(imageFile || formData.image_url) && (
                                        <Box
                                            sx={{
                                                width: 80,
                                                height: 80,
                                                borderRadius: 2,
                                                overflow: 'hidden',
                                                border: '2px solid white',
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                            }}
                                        >
                                            <img
                                                src={imageFile ? URL.createObjectURL(imageFile) : formData.image_url}
                                                alt="Preview"
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                }}
                                            />
                                        </Box>
                                    )}
                                </UploadArea>

                                {/* Status Toggles */}
                                <Paper
                                    sx={{
                                        p: 2,
                                        bgcolor: '#faf9f8',
                                        borderRadius: 3,
                                        border: '1px solid #fda4af20',
                                    }}
                                >
                                    <Stack spacing={2}>
                                        <Box sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}>
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#0f172a' }}>
                                                Best Seller
                                            </Typography>
                                            <Switch
                                                checked={formData.is_best_seller}
                                                onChange={(e) => setFormData({ ...formData, is_best_seller: e.target.checked })}
                                                sx={{
                                                    '& .MuiSwitch-switchBase.Mui-checked': {
                                                        color: '#fda4af',
                                                        '& + .MuiSwitch-track': {
                                                            backgroundColor: '#fda4af',
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>

                                        <Box sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}>
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#0f172a' }}>
                                                Trending Now
                                            </Typography>
                                            <Switch
                                                checked={formData.is_trending}
                                                onChange={(e) => setFormData({ ...formData, is_trending: e.target.checked })}
                                                sx={{
                                                    '& .MuiSwitch-switchBase.Mui-checked': {
                                                        color: '#fda4af',
                                                        '& + .MuiSwitch-track': {
                                                            backgroundColor: '#fda4af',
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Stack>
                                </Paper>

                                {/* Stock Status */}
                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 600,
                                            color: '#0f172a',
                                            mb: 1.5,
                                        }}
                                    >
                                        Product Status
                                    </Typography>
                                    <Box sx={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(3, 1fr)',
                                        gap: 1,
                                    }}>
                                        {['available', 'new', 'out_of_stock'].map((status) => (
                                            <StatusButton
                                                key={status}
                                                variant="outlined"
                                                active={formData.stock_status === status}
                                                onClick={() => setFormData({ ...formData, stock_status: status })}
                                                fullWidth
                                            >
                                                {status.replace('_', ' ')}
                                            </StatusButton>
                                        ))}
                                    </Box>
                                </Box>
                            </Stack>
                        </DialogContent>

                        <DialogActions sx={{ p: 3, pt: 1, gap: 1 }}>
                            <Button
                                onClick={handleClose}
                                sx={{
                                    color: '#94a3b8',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    borderRadius: 2,
                                    px: 3,
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={uploading}
                                sx={{
                                    backgroundColor: '#fda4af',
                                    borderRadius: 2,
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    px: 4,
                                    '&:hover': { backgroundColor: '#fb7185' },
                                    '&.Mui-disabled': { backgroundColor: '#fda4af80' }
                                }}
                            >
                                {uploading ? <CircularProgress size={24} color="inherit" /> :
                                    (editingProduct ? 'Save Changes' : 'Create Flower')}
                            </Button>
                        </DialogActions>
                    </Box>
                </StyledDialog>

                {/* Snackbar for notifications */}
                <Snackbar
                    open={snackbar.open}
                    autoHideDuration={6000}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={() => setSnackbar({ ...snackbar, open: false })}
                        severity={snackbar.severity}
                        sx={{
                            borderRadius: 2,
                            '& .MuiAlert-icon': { color: snackbar.severity === 'success' ? '#e2c0c0' : 'inherit' }
                        }}
                    >
                        {snackbar.message}
                    </Alert>
                </Snackbar>

                {/* Decorative Footer */}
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
                            color: '#e2c0c0',
                            fontSize: '2rem',
                        }}
                    />
                </Box>
            </Container>
        </Box>
    );
}