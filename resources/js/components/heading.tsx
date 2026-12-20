export default function Heading({
    title,
    description,
    variant = 'default',
}: {
    title: string;
    description?: string;
    variant?: 'default' | 'small';
}) {
    return (
        <header className={variant === 'small' ? '' : 'mb-6 space-y-1'}>
            <h2
                className={
                    variant === 'small'
                        ? 'text-base leading-[1.3] font-semibold tracking-[-0.015em]'
                        : 'text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] md:text-2xl'
                }
            >
                {title}
            </h2>
            {description && (
                <p className="mt-1 max-w-[560px] text-[13px] leading-[1.5] text-muted-foreground">
                    {description}
                </p>
            )}
        </header>
    );
}
