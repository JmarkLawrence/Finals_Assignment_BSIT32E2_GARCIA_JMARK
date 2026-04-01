import BioSection from '../components/about/BioSection'
import JourneySection from '../components/about/JourneySection'
import StackSection from '../components/about/StackSection'

export default function About() {
  return (
    <section className="grid-3">
      <BioSection />
      <JourneySection />
      <StackSection />
    </section>
  )
}
