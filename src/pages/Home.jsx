import { useNavigate } from 'react-router-dom'
import SiteButton from '../components/site/SiteButton.jsx'
import SiteLayout from '../components/site/SiteLayout.jsx'

export default function Home() {
  const navigate = useNavigate()
  return (
    <SiteLayout>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 animate-[fade_2s]">
        <h1 className="site-text-shadow text-5xl font-light sm:text-6xl">Select Stage Wrapper</h1>
        <p className="site-text-shadow text-2xl font-light text-white/90">Pour MegaMan Maker</p>
        <p className="site-text-shadow mt-4 max-w-2xl text-lg font-light text-white/80">
          Regroupez 9 levels Mega Man Maker dans un écran de sélection de boss, avec password à l’ancienne.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <SiteButton size="large" onClick={() => navigate('/create')}>Créer</SiteButton>
          <SiteButton size="large" color="indigo" onClick={() => navigate('/load')}>Charger</SiteButton>
        </div>
      </div>
    </SiteLayout>
  )
}
