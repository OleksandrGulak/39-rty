function Card({ title, subtitle, children, isHighlighted }) {
  const styles = {
    border: isHighlighted ? '2px solid #007bff' : '1px solid #ccc',
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: isHighlighted ? '#e6f0ff' : '#fff',
    marginBottom: '16px',
  }

  return (
    <div style={styles}>
      <h2>{title}</h2>
      {subtitle && <h4 style={{ color: '#555' }}>{subtitle}</h4>}
      <div>{children}</div>
    </div>
  )
}

export default Card