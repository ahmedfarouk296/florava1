import { useState } from 'react';
import ProductDetailsModal from './ProductDetailsModal';

export default function ProductCard({ image, name, code, price, description, highlighted = false, stock_status = 'available' }) {
    const [modalOpen, setModalOpen] = useState(false);

    // Color mapping for status labels
    const statusConfig = {
        'out_of_stock': { label: 'Out of Stock', color: 'bg-zinc-900', text: 'text-white' },
        'new': { label: 'New Arrival', color: 'bg-brand-pink', text: 'text-white' },
        'available': { label: null }
    };

    const currentStatus = statusConfig[stock_status] || statusConfig['available'];

    return (
        <>
            <div
                onClick={() => setModalOpen(true)}
                className={`group relative bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-xl cursor-pointer border border-brand-pink/50 ${highlighted ? 'ring-2 ring-brand-pink/20' : ''}`}
            >
                {/* Product Image Container with Padding */}
                <div className="p-3">
                    <div className="aspect-[4/5] overflow-hidden bg-gray-50 rounded-2xl relative pointer-events-none sm:pointer-events-auto">
                        <img
                            src={image}
                            alt={name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Status Label Overlay on Image */}
                        {currentStatus.label && (
                            <div className={`absolute top-3 left-3 ${currentStatus.color} ${currentStatus.text} text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm z-10`}>
                                {currentStatus.label}
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Info */}
                <div className="p-6 flex flex-col items-center text-center">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2 font-bold">{code}</span>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 group-hover:text-brand-pink transition-colors leading-tight">{name}</h3>

                    {/* Description Snippet */}
                    <p className="text-[11px] text-gray-400 line-clamp-1 mb-5 px-2">
                        {description || "Handcrafted artisan flower"}
                    </p>

                    {/* View Details Button */}
                    <button
                        onClick={() => setModalOpen(true)}
                        className="bg-brand-pink text-white w-full py-4 rounded-2xl text-xs font-bold hover:bg-zinc-900 transition-all duration-300 transform active:scale-95 shadow-lg shadow-rose-100 border border-brand-pink"
                    >
                        View Details
                    </button>
                </div>

                {highlighted && !currentStatus.label && (
                    <div className="absolute top-3 left-3 bg-brand-pink text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                        Trending
                    </div>
                )}
            </div>

            <ProductDetailsModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                product={{ image, name, code, price, description, stock_status }}
            />
        </>
    );
}
