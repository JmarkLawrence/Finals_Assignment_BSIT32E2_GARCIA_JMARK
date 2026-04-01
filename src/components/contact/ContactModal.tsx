type Props = {
  sender: string
  message: string
  onClose: () => void
}

export default function ContactModal({ sender, message, onClose }: Props) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="card modal">
        <h3>Submission Received</h3>
        <p>
          <strong>Sender:</strong> {sender}
        </p>
        <p>
          <strong>Message:</strong> {message}
        </p>
        <button className="btn btn-primary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}
