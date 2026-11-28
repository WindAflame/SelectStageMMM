const COLORS = {
  lightblue: 'bg-mmm-lightblue',
  indigo: 'bg-mmm-indigo',
  orange: 'bg-mmm-orange',
  flat: 'bg-transparent shadow-none! hover:bg-white/10',
}

const SIZES = {
  normal: 'h-9 px-4 text-sm',
  large: 'h-[54px] px-7 text-[15px]',
}

/** Square, uppercase Materialize-style button, as on megamanmaker.com. */
export default function SiteButton({ color = 'lightblue', size = 'normal', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`z-depth-1 inline-flex items-center justify-center rounded-none font-medium tracking-wide text-white uppercase transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100 ${COLORS[color]} ${SIZES[size]} ${className}`}
      {...props}
    />
  )
}
