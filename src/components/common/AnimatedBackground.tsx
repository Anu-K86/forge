import './AnimatedBackground.css'

interface AnimatedBackgroundProps {
  variant?: 'company' | 'contact'
}

const AnimatedBackground = ({ variant = 'company' }: AnimatedBackgroundProps) => {
  const icons = variant === 'company' 
    ? ['⭐', '💡', '🚀', '✨', '🎯', '💎', '🌟', '⚡', '🔧', '🎨']
    : ['💌', '📧', '📱', '✉️', '💬', '📮', '🎈', '💝', '🌟', '✨']

  return (
    <div className="animated-background" data-variant={variant}>
      {icons.map((icon, index) => (
        <div
          key={index}
          className="floating-icon"
          style={{
            '--delay': `${index * 0.5}s`,
            '--duration': `${15 + index * 2}s`,
            '--start-x': `${10 + (index * 8)}%`,
            '--start-y': `${20 + (index * 5)}%`,
          } as React.CSSProperties}
        >
          <span className="icon-emoji">{icon}</span>
        </div>
      ))}
      
      {/* Additional decorative shapes */}
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={`shape-${index}`}
          className="floating-shape"
          style={{
            '--delay': `${index * 0.8}s`,
            '--duration': `${20 + index * 3}s`,
            '--start-x': `${5 + (index * 12)}%`,
            '--start-y': `${15 + (index * 7)}%`,
            '--size': `${20 + (index % 3) * 10}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

export default AnimatedBackground

