export function ProgressBar({ value = 0, max = 100, className = '' }) {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className={`progress-bar ${className}`}>
            <div
                className="progress-bar-fill"
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
}

export function CircularProgress({ value = 0, max = 100, size = 120, strokeWidth = 8 }) {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="circular-progress" style={{ width: size, height: size }}>
            <svg width={size} height={size}>
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                </defs>
                <circle
                    className="circular-progress-bg"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                />
                <circle
                    className="circular-progress-fill"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                />
            </svg>
            <div className="circular-progress-text">
                {Math.round(percentage)}%
            </div>
        </div>
    );
}
