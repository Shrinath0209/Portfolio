import { useEffect, useRef } from 'react'

const SnakePreview = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    const gridSize = 10
    
    let snake = [
      { x: 50, y: 50 },
      { x: 40, y: 50 },
      { x: 30, y: 50 },
      { x: 20, y: 50 }
    ]
    let direction = 'RIGHT'
    let food = { x: 80, y: 50 }

    const draw = () => {
      // Clear canvas
      ctx.fillStyle = '#111827'
      ctx.fillRect(0, 0, width, height)

      // Add a subtle grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
      for (let i = 0; i < width; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i, height)
        ctx.stroke()
      }
      for (let i = 0; i < height; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, i)
        ctx.lineTo(width, i)
        ctx.stroke()
      }

      // Draw food
      ctx.fillStyle = '#EF4444'
      ctx.beginPath()
      ctx.arc(food.x + gridSize / 2, food.y + gridSize / 2, gridSize / 2.5, 0, Math.PI * 2)
      ctx.fill()

      // Move snake
      const head = { ...snake[0] }
      if (direction === 'RIGHT') head.x += gridSize
      if (direction === 'LEFT') head.x -= gridSize
      if (direction === 'UP') head.y -= gridSize
      if (direction === 'DOWN') head.y += gridSize

      // Simple AI logic to move towards food
      if (head.x === food.x && head.y === food.y) {
        food = {
          x: Math.floor(Math.random() * (width / gridSize)) * gridSize,
          y: Math.floor(Math.random() * (height / gridSize)) * gridSize
        }
      } else {
        snake.pop()
      }

      // Prevent going out of bounds
      if (head.x >= width) head.x = 0
      if (head.x < 0) head.x = width - gridSize
      if (head.y >= height) head.y = 0
      if (head.y < 0) head.y = height - gridSize

      snake.unshift(head)

      // Randomly change direction towards food
      if (Math.random() > 0.8) {
        if (head.x < food.x) direction = 'RIGHT'
        else if (head.x > food.x) direction = 'LEFT'
        else if (head.y < food.y) direction = 'DOWN'
        else if (head.y > food.y) direction = 'UP'
      }

      // Draw snake
      snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? '#10B981' : '#059669'
        ctx.fillRect(part.x + 1, part.y + 1, gridSize - 2, gridSize - 2)
      })
    }

    const interval = setInterval(draw, 150)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="snake-preview" style={{ width: '100%', height: '150px', background: '#111827', borderRadius: '8px', overflow: 'hidden' }}>
      <canvas ref={canvasRef} width={300} height={150} style={{ width: '100%', height: '100%', imageRendering: 'pixelated' }} />
    </div>
  )
}

export default SnakePreview
