// Shadows live in the .nb-* component classes (index.css), not in Tailwind
// shadow utilities: utilities would win the cascade and freeze the hover lift.
const buttonBase =
  'nb-btn nb-lift nb-press inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[0.95rem] font-semibold leading-tight disabled:pointer-events-none disabled:opacity-60'

// Each variant sets its own text colour so two colour utilities never compete.
const buttonVariants = {
  primary: 'bg-clay text-ink',
  secondary: 'bg-paper text-ink',
  dark: 'bg-ink text-paper',
} as const

export type ButtonVariant = keyof typeof buttonVariants

export function buttonClass(variant: ButtonVariant = 'secondary', extra = '') {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`.trim()
}
