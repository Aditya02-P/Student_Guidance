export function SkeletonLine({ className = '' }) {
    return (
        <div className={`skeleton h-4 rounded ${className}`} />
    );
}

export function SkeletonCard({ className = '' }) {
    return (
        <div className={`card ${className}`}>
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className="skeleton w-10 h-10 rounded-xl" />
                    <div className="space-y-2 flex-1">
                        <div className="skeleton h-4 w-1/3 rounded" />
                        <div className="skeleton h-3 w-1/4 rounded" />
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="skeleton h-4 w-full rounded" />
                    <div className="skeleton h-4 w-5/6 rounded" />
                    <div className="skeleton h-4 w-4/6 rounded" />
                </div>
            </div>
        </div>
    );
}

export function SkeletonChart({ className = '' }) {
    return (
        <div className={`card ${className}`}>
            <div className="space-y-4">
                <div className="skeleton h-6 w-1/4 rounded" />
                <div className="flex items-end gap-3 h-48">
                    {[40, 70, 55, 85, 65, 75].map((height, i) => (
                        <div
                            key={i}
                            className="skeleton flex-1 rounded-t"
                            style={{ height: `${height}%` }}
                        />
                    ))}
                </div>
                <div className="flex justify-between">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="skeleton h-3 w-8 rounded" />
                    ))}
                </div>
            </div>
        </div>
    );
}

export function SkeletonRoadmap({ className = '' }) {
    return (
        <div className={`${className}`}>
            <div className="flex flex-col gap-0 py-4">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex gap-4 relative">
                        {/* Number circle */}
                        <div className="flex flex-col items-center">
                            <div className="skeleton w-10 h-10 rounded-full shrink-0" />
                            {i < 5 && <div className="skeleton w-0.5 flex-1 min-h-[60px] mt-2" />}
                        </div>
                        {/* Card */}
                        <div className="card flex-1 mb-4 space-y-3">
                            <div className="skeleton h-5 w-1/3 rounded" />
                            <div className="skeleton h-4 w-full rounded" />
                            <div className="skeleton h-4 w-5/6 rounded" />
                            <div className="flex gap-2 mt-2">
                                <div className="skeleton h-3 w-16 rounded" />
                                <div className="skeleton h-5 w-20 rounded-full" />
                                <div className="skeleton h-5 w-24 rounded-full" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
