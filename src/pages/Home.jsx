import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import PixelButton from '../components/PixelButton.jsx'

export default function Home() {
  const navigate = useNavigate()
  return (
    <div className="stage-bg flex min-h-screen flex-col">
      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
        <h1 className="font-pixel text-2xl leading-relaxed text-mm-yellow drop-shadow-[4px_4px_0_#000] sm:text-4xl">
          Select Stage Wrapper
        </h1>
        <p className="font-pixel text-xs text-mm-cyan sm:text-sm">Pour MegaMan Maker</p>
        <div className="mt-10 flex flex-col gap-5 sm:flex-row">
          <PixelButton className="w-48" onClick={() => navigate('/create')}>Créer</PixelButton>
          <PixelButton className="w-48" onClick={() => navigate('/load')}>Charger</PixelButton>
        </div>
      </main>
      <Footer />
    </div>
  )
}
