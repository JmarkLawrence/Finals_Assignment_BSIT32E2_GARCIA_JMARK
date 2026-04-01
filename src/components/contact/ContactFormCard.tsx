import { useForm } from 'react-hook-form'

type ContactValues = {
  sender: string
  message: string
}

type Props = {
  onSubmitted: (values: ContactValues) => void
}

export default function ContactFormCard({ onSubmitted }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>()

  return (
    <section className="card">
      <form
        className="contact-form"
        onSubmit={handleSubmit((values) => {
          onSubmitted(values)
          reset()
        })}
      >
        <div className="field">
          <label htmlFor="sender">Sender Name</label>
          <input
            id="sender"
            {...register('sender', { required: 'Sender name is required.' })}
          />
          {errors.sender ? (
            <span className="error-text">{errors.sender.message}</span>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={4}
            {...register('message', { required: 'Message is required.' })}
          />
          {errors.message ? (
            <span className="error-text">{errors.message.message}</span>
          ) : null}
        </div>
        <button type="submit" className="btn btn-primary">
          Submit Message
        </button>
      </form>
    </section>
  )
}
