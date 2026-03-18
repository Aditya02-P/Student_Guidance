export default function Input({
    label,
    error,
    icon: Icon,
    className = '',
    ...props
}) {
    return (
        <div className="space-y-1.5">
            {label && (
                <label className="block text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        <Icon className="w-5 h-5" />
                    </div>
                )}
                <input
                    className={`w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${Icon ? 'pl-11' : ''
                        } ${error ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : ''} ${className}`}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}

export function Textarea({
    label,
    error,
    className = '',
    rows = 4,
    ...props
}) {
    return (
        <div className="space-y-1.5">
            {label && (
                <label className="block text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}
            <textarea
                rows={rows}
                className={`w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none ${error ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : ''
                    } ${className}`}
                {...props}
            />
            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}

export function Select({
    label,
    error,
    options = [],
    className = '',
    ...props
}) {
    return (
        <div className="space-y-1.5">
            {label && (
                <label className="block text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}
            <select
                className={`w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${error ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : ''
                    } ${className}`}
                {...props}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}
