# F1 Racing Game

An exciting interactive F1 racing game built with React and Vite, featuring Charles Leclerc's Ferrari with his wife as passenger, racing against AI-controlled Mercedes cars on a circular track.

## Features

- **Playable Ferrari F1 Car** - Control Charles Leclerc's Ferrari with his wife as passenger
- **Realistic Physics** - Smooth acceleration, deceleration, and turning mechanics
- **AI Competitors** - 3 Mercedes F1 cars that drive autonomously around the track
- **Circular Track** - Authentic F1 circuit with boundaries and collision detection
- **Track Environment** - Trees, paparazzi photographers, and spectators around the circuit
- **Live HUD** - Real-time speed and score display
- **Responsive Controls** - Arrow keys or WASD for intuitive driving

## Controls

- **↑ / W** - Accelerate
- **↓ / S** - Brake/Reverse
- **← / A** - Turn Left
- **→ / D** - Turn Right

## Game Mechanics

- Both player and AI cars must stay within the circular track boundaries
- Collision with boundaries causes the car to bounce back
- AI cars continuously drive around the circuit while maintaining speed
- Score increases based on your driving speed
- Real-time HUD displays current speed and total score

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The game will be available at `http://localhost:5173/`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── Game.jsx                    # Main game logic and loop
├── components/
│   ├── Car.jsx               # Player's Ferrari with characters
│   ├── AICar.jsx             # AI-controlled Mercedes cars
│   └── Track.jsx             # Racing circuit, obstacles, and scenery
├── styles/
│   ├── Game.css              # Main game styling
│   ├── Car.css               # Ferrari styling
│   ├── AICar.css             # Mercedes styling
│   └── Track.css             # Track and environment styling
└── App.jsx                    # Application entry point
```

## Technologies

- **React** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling and animations

## Features in Detail

### Player Car (Ferrari)
- Charles Leclerc as driver with his wife as passenger
- Smooth rotation and movement mechanics
- Speed management with acceleration and deceleration
- Collision detection with track boundaries
- Visual feedback through speed and score HUD

### AI Cars (Mercedes)
- 3 independent Mercedes F1 cars
- Autonomous driving along the circular track
- Boundary detection and enforcement
- Two color variants (silver and black)
- Realistic track-following behavior

### Track
- Elliptical racing circuit
- Grass areas with trees
- Paparazzi photographers positioned around the circuit
- Clear start/finish line markings
- Visual road markings for lane guidance
- Obstacles for added challenge

## License

This project is open source and available under the MIT License.
