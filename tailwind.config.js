/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"MiSans"',
          '"HarmonyOS Sans SC"',
          '"Alibaba PuHuiTi 3.0"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        display: [
          '"D-DIN Exp"',
          '"DIN Alternate"',
          'Bahnschrift',
          '"MiSans"',
          '"HarmonyOS Sans SC"',
          '"PingFang SC"',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          '"Fira Code"',
          'ui-monospace',
          'SFMono-Regular',
          'monospace',
        ],
      },
      colors: {
        bmb: {
          canvas: '#F7F8F9',
          blue: '#315EFE',
          cobalt: '#3A5CE4',
          deep: '#20293D',
          cyan: '#00D3ED',
          ink: '#0C0D15',
          body: '#464C5E',
          muted: '#757F9C',
          subtle: '#858B9C',
          pill: '#F3F3F3',
        },
      },
      boxShadow: {
        'bmb-card':
          '0 16px 42px -30px rgba(12, 26, 60, 0.18), 0 6px 16px -14px rgba(12, 26, 60, 0.12)',
        'bmb-hover':
          '0 22px 48px -24px rgba(33, 82, 204, 0.22), 0 8px 20px -12px rgba(12, 26, 60, 0.12)',
        'bmb-cta': '1px 2px 14px rgba(63, 125, 240, 0.34)',
        'bmb-secondary': '0 1px 6px rgba(63, 125, 240, 0.14)',
      },
    },
  },
  plugins: [],
};
