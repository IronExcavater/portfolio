export default {
    content: ['**/*.{ts,tsx,js,jsx,html}'],
    theme: {
        extend: {
            colors: {
                ink: 'var(--color-text)',
                muted: 'var(--color-muted)',
                accent: 'var(--color-accent)',
            },
            boxShadow: {
                glass: 'var(--shadow)',
                glassStrong: 'var(--shadow-strong)',
            },
            borderRadius: {
                glass: 'var(--radius)',
            },
        },
    },
};
