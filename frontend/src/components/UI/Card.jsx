export default function Card({
    children,
    title,
    subtitle,
    icon: Icon,
    className = '',
    hover = true,
    ...props
}) {
    return (
        <div
            className={`card ${hover ? 'hover-lift' : ''} ${className}`}
            {...props}
        >
            {(title || Icon) && (
                <div className="flex items-center gap-3 mb-4">
                    {Icon && (
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                        </div>
                    )}
                    <div>
                        {title && <h3 className="font-semibold text-lg text-slate-900">{title}</h3>}
                        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
                    </div>
                </div>
            )}
            {children}
        </div>
    );
}
