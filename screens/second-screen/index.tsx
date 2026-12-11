export function SecondScreen() {
  return (
    <section
      style={{
        padding: 'var(--space-8)',
        maxWidth: '56rem',
        margin: '0 auto',
      }}
    >
      <h1 style={{ fontSize: 'var(--text-xl)', margin: '0 0 var(--space-3)' }}>
        Second screen (Task 3)
      </h1>
      <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
        Placeholder screen. Will be built using only{' '}
        <code>docs/components.md</code> and <code>tokens/tokens.css</code>.
      </p>
    </section>
  )
}
