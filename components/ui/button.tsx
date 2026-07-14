import { cn } from '@/lib/utils'

export function Button({
  className = '',
  variant = 'primary',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline'
}) {
  return (
    <button
      className={cn(
        'inline-flex h-[58px] items-center justify-center gap-2 rounded-[16px] px-[30px] text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:scale-100',
        variant === 'primary'
          ? 'bg-accent text-white hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-soft hover:scale-[1.02]'
          : 'border border-border bg-white/40 backdrop-blur-sm text-ink hover:bg-neutral-100/60 hover:-translate-y-0.5 hover:scale-[1.02]',
        className
      )}
      {...props}
    />
  )
}
