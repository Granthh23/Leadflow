interface AvatarProps {
    name: string;
    color: string;
    size?: 'sm' | 'md' | 'lg';
}

const sizes = {
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-11 h-11 text-sm',
};

export default function Avatar({ name, color, size = 'md' }: AvatarProps) {
    const initials = name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <div
            className={`
        ${sizes[size]}
        rounded-full flex items-center justify-center
        font-bold text-white flex-shrink-0
      `}
            style={{ backgroundColor: color }}
        >
            {initials}
        </div>
    );
}
