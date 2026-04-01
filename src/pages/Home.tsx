import HomeHero from '../components/home/HomeHero'
import HomeHighlights from '../components/home/HomeHighlights'
import HomeQuote from '../components/home/HomeQuote'

export default function Home() {
  return (
    <section className="grid-3">
      <HomeHero />
      <HomeHighlights />
      <HomeQuote />
    </section>
  )
}
