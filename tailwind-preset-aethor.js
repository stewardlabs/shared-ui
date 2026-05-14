/**
 * Tailwind CSS Preset — Aethor (aethor.io)
 *
 * Usage (Tailwind v4 CSS):
 *   @config "../../../shared-ui/tailwind-preset-aethor.js";
 *
 * Requires tokens/colors.css & tokens/typography.css imported in your CSS.
 */
export default {
  theme: {
    extend: {
      colors: {
        'void': 'var(--ae-void)',
        'deep': 'var(--ae-deep)',
        'mid': 'var(--ae-mid)',
        'glow': 'var(--ae-glow)',
        'bright': 'var(--ae-bright)',
        'beam-blue': 'var(--ae-beam-blue)',
        'arc-violet': 'var(--ae-arc-violet)',
        'spark-amber': 'var(--ae-spark-amber)',
        'ae-slate-900': 'var(--ae-slate-900)',
        'ae-slate-700': 'var(--ae-slate-700)',
        'ae-slate-400': 'var(--ae-slate-400)',
        'ae-slate-200': 'var(--ae-slate-200)',
        'off-white': 'var(--ae-off-white)',
        'pure-white': 'var(--ae-pure-white)',
        'signal-amber': 'var(--ae-signal-amber)',
        'alert-coral': 'var(--ae-alert-coral)',
      },
      fontFamily: {
        display: ['Outfit', 'Pretendard Variable', 'sans-serif'],
        body: ['Pretendard Variable', 'sans-serif'],
        mono: ['JetBrains Mono', 'Pretendard Variable', 'monospace'],
        sans: ['Pretendard Variable', 'sans-serif'],
      },
    },
  },
};
