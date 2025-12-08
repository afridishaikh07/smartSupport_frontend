export const getStatusColor = (status: string): string => {
    const s = status.toLowerCase();
    if (s.includes('delivered')) return 'bg-green-500/20 text-green-400 border-green-500/30';
    if (s.includes('shipped')) return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    if (s.includes('pending')) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
};

export const cn = (...classes: string[]) => {
    return classes.filter(Boolean).join(' ');
};