export default function SectionWrapper({ children, className = "", title, subtitle, id }) {
    return (
        <section id={id} className={`relative py-12 px-4 w-full clear-both flex flex-col items-center ${className}`}>
            <div className="flex flex-col items-center text-center mb-20 relative z-10 pt-12">
                {title && (
                    <h2 className="text-6xl font-['Great_Vibes'] text-brand-pink mb-10 py-4 leading-[1.2]">
                        {title}
                    </h2>
                )}
                {subtitle && (
                    <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
                        {subtitle}
                    </p>
                )}
                {(title || subtitle) && (
                    <div className="w-20 h-1 bg-brand-pink rounded-full mt-10 opacity-20" />
                )}
            </div>
            <div className="w-full flex flex-col items-center">
                {children}
            </div>
        </section>
    );
}
