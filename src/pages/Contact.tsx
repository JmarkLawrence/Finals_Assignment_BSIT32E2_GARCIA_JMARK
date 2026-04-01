import { useState } from 'react'
import ContactDetails from '../components/contact/ContactDetails'
import ContactFormCard from '../components/contact/ContactFormCard'
import ContactIntro from '../components/contact/ContactIntro'
import ContactModal from '../components/contact/ContactModal'

type ContactSubmission = {
  sender: string
  message: string
}

export default function Contact() {
  const [submission, setSubmission] = useState<ContactSubmission | null>(null)

  return (
    <>
      <section className="grid-3">
        <ContactIntro />
        <ContactFormCard onSubmitted={setSubmission} />
        <ContactDetails />
      </section>
      {submission ? (
        <ContactModal
          sender={submission.sender}
          message={submission.message}
          onClose={() => setSubmission(null)}
        />
      ) : null}
    </>
  )
}
