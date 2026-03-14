import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CallIcon from '@mui/icons-material/Call';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

export default function ProductDetailsModal({ open, onClose, product }) {
    if (!product) return null;

    const { name, code, price, image, description } = product;

    const handleWhatsAppOrder = () => {
        const message = encodeURIComponent(`Hi Florava! I'm interested in the ${name} (${code}). Could you provide more details?`);
        window.open(`https://wa.me/201234567890?text=${message}`, '_blank');
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: '32px',
                    overflow: 'hidden',
                    backgroundColor: '#fff',
                    position: 'relative',
                    margin: '16px',
                    maxHeight: 'calc(100% - 32px)',
                    border: '3px solid #fda4af',
                }
            }}
        >
            <Box sx={{
                position: 'relative',
                height: 'auto',
                maxHeight: '100%',
                outline: 'none',
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        zIndex: 20,
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        backdropFilter: 'blur(12px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        '&:hover': { backgroundColor: '#fff' }
                    }}
                >
                    <CloseIcon sx={{ color: '#1e293b' }} />
                </IconButton>

                {/* Product Image - Smaller */}
                <Box sx={{ p: 2 }}>
                    <Box
                        sx={{
                            aspectRatio: '1/1',
                            width: '100%',
                            overflow: 'hidden',
                            bgcolor: '#faf9f8',
                            borderRadius: '24px',
                            border: '2px solid #fda4af',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                            position: 'relative',
                        }}
                    >
                        <img
                            src={image}
                            alt={name}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                            }}
                        />

                        {/* Status Label Overlay */}
                        {product.stock_status && product.stock_status !== 'available' && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: 12,
                                    left: 12,
                                    bgcolor: product.stock_status === 'new' ? '#fda4af' : '#18181b', // #18181b is zinc-900 equivalent
                                    color: 'white',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    fontSize: '9px',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    zIndex: 10,
                                }}
                            >
                                {product.stock_status === 'new' ? 'New Arrival' : 'Out of Stock'}
                            </Box>
                        )}
                    </Box>
                </Box>

                {/* Content - Compact */}
                <Box sx={{
                    px: 2.5,
                    pb: 2.5,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}>
                    {/* SKU Chip */}
                    <Chip
                        label={code}
                        size="small"
                        sx={{
                            fontSize: '9px',
                            fontWeight: 600,
                            letterSpacing: '0.2em',
                            color: '#94a3b8',
                            bgcolor: '#f1f5f9',
                            borderRadius: '20px',
                            height: '20px',
                            mb: 1,
                        }}
                    />

                    {/* Product Name */}
                    <Typography
                        variant="h6"
                        component="h2"
                        sx={{
                            fontWeight: 700,
                            color: '#0f172a',
                            mb: 0.5,
                            textAlign: 'center',
                            fontSize: '1.1rem',
                        }}
                    >
                        {name}
                    </Typography>

                    {/* Price */}
                    <Typography
                        variant="h5"
                        component="p"
                        sx={{
                            fontWeight: 700,
                            color: '#fda4af',
                            mb: 1.5,
                            textAlign: 'center',
                            fontSize: '1.25rem',
                        }}
                    >
                        ${price}
                    </Typography>

                    {/* Divider */}
                    <Divider sx={{ width: 30, height: 3, bgcolor: '#fda4af', opacity: 0.2, borderRadius: 'full', mb: 1.5 }} />

                    {/* Description - Limited lines */}
                    <Typography
                        variant="body2"
                        sx={{
                            color: '#64748b',
                            textAlign: 'center',
                            mb: 2,
                            px: 1,
                            lineHeight: 1.4,
                            fontSize: '0.8rem',
                            display: '-webkit-box',
                            overflow: 'hidden',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 2,
                        }}
                    >
                        {description || "A masterfully handcrafted flower made from premium pipe cleaners. Perfect as a gift or a permanent piece of artisanal decor for your home."}
                    </Typography>

                    {/* WhatsApp Button - Smaller */}
                    <Button
                        onClick={handleWhatsAppOrder}
                        startIcon={<WhatsAppIcon sx={{ fontSize: '1.2rem' }} />}
                        fullWidth
                        sx={{
                            bgcolor: '#25D366',
                            color: 'white',
                            py: 1.25,
                            borderRadius: '14px',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            textTransform: 'none',
                            boxShadow: '0 10px 20px -8px rgba(37, 211, 102, 0.4)',
                            '&:hover': {
                                bgcolor: '#20bd5b',
                            },
                            transition: 'all 0.2s',
                        }}
                    >
                        Order via WhatsApp
                    </Button>
                </Box>
            </Box>
        </Dialog>
    );
}