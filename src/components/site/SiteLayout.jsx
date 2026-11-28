import { Link } from 'react-router-dom'
import { MMM_WEBSITE } from '../../lib/mmm.js'

export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col text-center">
      <div className="site-bg-image" aria-hidden />
      <div className="site-bg-shade" aria-hidden />

      <nav className="glass h-[66px]">
        <div className="mx-auto flex h-full w-3/4 max-w-[1280px] items-center justify-between">
          <Link to="/" className="site-text-shadow flex h-full items-center bg-white/[0.125] px-4 text-xl font-light hover:bg-white/20">
            Select Stage Wrapper
          </Link>
          <a
            href={MMM_WEBSITE}
            target="_blank"
            rel="noreferrer"
            className="site-text-shadow hidden h-full items-center px-4 text-lg font-light hover:bg-white/[0.125] md:flex"
          >
            Mega Man Maker ↗
          </a>
        </div>
      </nav>

      <main className="mx-auto flex w-3/4 max-w-[1080px] flex-1 flex-col pt-4 pb-12">{children}</main>

      <footer className="glass text-sm">
        <div className="mx-auto w-3/4 max-w-[1080px] py-5 leading-relaxed">
          Projet de fan non affilié à Mega Man Maker ni à Capcom. Mega Man ainsi que les personnages et ressources
          associés sont la propriété de Capcom. Mega Man Maker est un jeu de fans indépendant.
        </div>
        <div className="bg-white/[0.0625] py-3 text-white/80">Select Stage Wrapper — projet non commercial</div>
      </footer>
    </div>
  )
}
