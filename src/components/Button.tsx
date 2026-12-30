import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

const base =
  'font-display inline-flex cursor-pointer items-center justify-center px-8 py-4 text-base tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

const variants: Record<Variant, string> = {
  primary: 'bg-gold text-night hover:bg-ivory',
  secondary: 'border border-ivory/40 text-ivory hover:border-ivory',
}

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}