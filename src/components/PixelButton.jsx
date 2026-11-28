const VARIANTS = {
  primary: 'bg-mm-blue hover:bg-mm-cyan hover:text-black',
  danger: 'bg-mm-red hover:bg-red-400',
  success: 'bg-green-700 hover:bg-green-500',
  ghost: 'bg-black/60 hover:bg-white/20',
}

export default function PixelButton({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`font-pixel border-4 border-black px-4 py-3 text-xs uppercase tracking-wide text-white shadow-[4px_4px_0_0_#000] transition-colors active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#000] disabled:cursor-not-allowed disabled:opacity-40 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}
