/**
 * Tailwind CSS Preset — Steward Labs (stewardlabs.io)
 *
 * Usage (Tailwind v4 CSS):
 *   @config "../../shared-ui/tailwind-preset-stewardlabs.js";
 *
 * Requires tokens/colors.css & tokens/typography.css imported in your CSS.
 */
export default {
  theme: {
    extend: {
      colors: {
        'deep-forest': 'var(--sl-deep-forest)',
        'steward-green': 'var(--sl-steward-green)',
        'vivid-teal': 'var(--sl-vivid-teal)',
        'glow-mint': 'var(--sl-glow-mint)',
        'sl-slate-900': 'var(--sl-slate-900)',
        'sl-slate-700': 'var(--sl-slate-700)',
        'sl-slate-400': 'var(--sl-slate-400)',
        'sl-slate-200': 'var(--sl-slate-200)',
        'off-white': 'var(--sl-off-white)',
        'pure-white': 'var(--sl-pure-white)',
        'signal-amber': 'var(--sl-signal-amber)',
        'alert-coral': 'var(--sl-alert-coral)',
      },
      fontFamily: {
        display: ['Outfit', 'Pretendard Variable', 'sans-serif'],
        body: ['Source Serif 4', 'Noto Serif KR', 'serif'],
        mono: ['JetBrains Mono', 'Pretendard Variable', 'monospace'],
        sans: ['Pretendard Variable', 'sans-serif'],
      },
    },
  },
};
