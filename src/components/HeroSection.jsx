import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Button from '@mui/material/Button';
import heroImage from '../assets/images/hero_roses.png';

export default function HeroSection() {
    return (
        <section className="px-4 pt-4">
            <div className="relative rounded-3xl overflow-hidden min-h-[420px] flex items-end">
                {/* Background Image */}
                <img
                    src={heroImage}
                    alt="Handcrafted pink roses bouquet"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

                {/* Content */}
                <div className="relative z-10 p-6 pb-8 flex flex-col items-center text-center w-full">
                    <h1 className="text-white text-[28px] leading-tight font-bold mb-3 max-w-[280px]">
                        Handcrafted flowers that never fade
                    </h1>
                    <p className="text-gray-300 text-sm mb-6 max-w-[260px] leading-relaxed">
                        Discover the beauty of eternal blooms, crafted with love and artistry.
                    </p>
                    <Button
                        variant="contained"
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                            backgroundColor: '#E83D6D',
                            borderRadius: '50px',
                            textTransform: 'none',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 600,
                            fontSize: '14px',
                            padding: '10px 24px',
                            boxShadow: '0 4px 20px rgba(232, 61, 109, 0.4)',
                            '&:hover': {
                                backgroundColor: '#d1325e',
                                boxShadow: '0 6px 24px rgba(232, 61, 109, 0.5)',
                                transform: 'scale(1.05)',
                            },
                            transition: 'all 0.3s ease',
                        }}
                    >
                        Explore Collection
                    </Button>
                </div>
            </div>
        </section>
    );
}
