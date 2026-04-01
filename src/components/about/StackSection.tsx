const stack = ['React + Vite', 'TypeScript', '.NET Core Web API']

export default function StackSection() {
  return (
    <section className="card">
      <h2>Tech Stack</h2>
      <ul>
        {stack.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </section>
  )
}
