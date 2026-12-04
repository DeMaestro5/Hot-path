import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

const base =
  'inline-flex h-12 cursor-pointer items-center justify-center rounded-[10px] px-6 font-sans text-[15px] transition duration-(--duration-quick) ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-amber font-semibold text-on-amber hover:brightness-110',
  secondary:
    'border border-white/20 bg-transparent font-medium text-text hover:border-white/40 hover:bg-white/5',
}

export function Button({ variant = 'primary', className = '', type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest} />
}
