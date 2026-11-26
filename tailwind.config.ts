import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#07061a',
        bg2: '#0e0b2b',
        ink: '#f4f1ff',
        mute: '#b4aed6',
        pink: '#ff4fd8',
        blue: '#2bb5ff',
        line: 'rgba(255,255,255,.14)',
      },
      backgroundImage: {
        'grad': 'linear-gradient(90deg, var(--pink), var(--blue))',
      },
      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        outfit: ['var(--font-outfit)', 'sans-serif'],
      },
      animation: {
        'eq': 'eq 1.2s ease-in-out infinite',
      },
      keyframes: {
        eq: {
          '0%, 100%': { transform: 'scaleY(0.4)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config