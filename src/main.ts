
import './style.css'

// Find the main container in our HTML page.
const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Game container could not be found.')
}

// Create the canvas where our game will be drawn.
const canvas = document.createElement('canvas')

canvas.width = 960
canvas.height = 540

app.appendChild(canvas)

// Get the drawing tools from the canvas.
const context = canvas.getContext('2d')

if (!context) {
  throw new Error('Could not create the game drawing context.')
}

// Draw the sky.
function drawSky(): void {
  const sky = context.createLinearGradient(0, 0, 0, 540)

  sky.addColorStop(0, '#87CEEB')
  sky.addColorStop(1, '#F9DFA7')

  context.fillStyle = sky
  context.fillRect(0, 0, 960, 540)
}

// Draw the ground behind the road.
function drawGround(): void {
  context.fillStyle = '#78945B'
  context.fillRect(0, 310, 960, 230)
}

// Draw a simple South African house.
function drawHouse(
  x: number,
  y: number,
  width: number,
  height: number,
  wallColour: string
): void {
  // House walls
  context.fillStyle = wallColour
  context.fillRect(x, y, width, height)

  // Roof
  context.fillStyle = '#75432F'
  context.beginPath()
  context.moveTo(x - 15, y)
  context.lineTo(x + width / 2, y - 45)
  context.lineTo(x + width + 15, y)
  context.closePath()
  context.fill()

  // Door
  context.fillStyle = '#49352A'
  context.fillRect(x + width / 2 - 15, y + height - 55, 30, 55)

  // Window
  context.fillStyle = '#B9E6F2'
  context.fillRect(x + 15, y + 25, 35, 30)

  context.strokeStyle = '#49352A'
  context.lineWidth = 3
  context.strokeRect(x + 15, y + 25, 35, 30)
}

// Draw a local spaza shop.
function drawSpazaShop(): void {
  const x = 620
  const y = 205
  const width = 180
  const height = 110

  // Shop building
  context.fillStyle = '#E8B85A'
  context.fillRect(x, y, width, height)

  // Shop sign
  context.fillStyle = '#276749'
  context.fillRect(x, y - 32, width, 32)

  context.fillStyle = '#FFFFFF'
  context.font = 'bold 20px Arial'
  context.fillText('SPAZA SHOP', x + 18, y - 10)

  // Shop entrance
  context.fillStyle = '#49352A'
  context.fillRect(x + 70, y + 48, 45, 62)

  // Shop window
  context.fillStyle = '#B9E6F2'
  context.fillRect(x + 15, y + 35, 40, 35)
}

// Draw the road and pavement.
function drawRoad(): void {
  // Pavement
  context.fillStyle = '#B8B5AD'
  context.fillRect(0, 370, 960, 50)

  // Road
  context.fillStyle = '#454545'
  context.fillRect(0, 420, 960, 120)

  // Road markings
  context.strokeStyle = '#F5F0D8'
  context.lineWidth = 5
  context.setLineDash([35, 25])

  context.beginPath()
  context.moveTo(0, 480)
  context.lineTo(960, 480)
  context.stroke()

  context.setLineDash([])
}

// Draw the entire neighbourhood.
function drawNeighbourhood(): void {
  drawSky()
  drawGround()

  // Houses along the street
  drawHouse(70, 220, 150, 150, '#D88B62')
  drawHouse(300, 245, 135, 125, '#E5CF9A')

  // Local shop
  drawSpazaShop()

  // Road and pavement
  drawRoad()
}

// Start drawing.
drawNeighbourhood()
