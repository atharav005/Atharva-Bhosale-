export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
};

export const formatDistance = (meters: number): string => {
    return `${(meters / 1000).toFixed(2)} km`;
};

export const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
};

export const formatPace = (speedMetersPerSecond: number): string => {
    if (speedMetersPerSecond === 0) return '0:00 /km';
    const secondsPerKm = 1000 / speedMetersPerSecond;
    const minutes = Math.floor(secondsPerKm / 60);
    const seconds = Math.floor(secondsPerKm % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')} /km`;
};

export const formatSpeed = (speedMetersPerSecond: number): string => {
    return `${(speedMetersPerSecond * 3.6).toFixed(1)} km/h`;
};

export const formatElevation = (meters: number): string => {
    return `${Math.round(meters)} m`;
};
