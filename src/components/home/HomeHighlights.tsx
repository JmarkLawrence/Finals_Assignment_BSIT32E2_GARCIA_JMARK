const highlights = ['Routing Architecture', 'Theme Context', 'Modern Form Handling']

export default function HomeHighlights() {
  return (
    <section className="card">
      <h2>Highlights</h2>
      <ul>
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
