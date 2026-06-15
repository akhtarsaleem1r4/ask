# Celestial Gardens - A 3D Dream Game

## Overview
**Celestial Gardens** is a serene 3D exploration game built with Three.js. Journey through mystical floating islands among the stars, collect glowing orbs of light, and experience the tranquility of a cosmic garden.

## Features

### 🌟 Immersive 3D World
- **Floating Islands**: Explore 15+ unique floating islands with crystal formations
- **Dynamic Skybox**: 5000+ twinkling stars create an immersive space environment
- **Magical Flora**: Animated glowing flowers that sway gently in the cosmic breeze
- **Particle Effects**: Beautiful particle explosions when collecting orbs

### 🎮 Gameplay Mechanics
- **Free Flight Movement**: Fly freely in 3D space with smooth physics-based controls
- **Collectible Orbs**: Gather 20 golden orbs scattered throughout the realm (respawn indefinitely)
- **Score System**: Earn 10 points per orb collected
- **Altitude Tracking**: Monitor your flight height in real-time

### ✨ Visual Effects
- **Dynamic Lighting**: Multiple light sources including moonlight and ambient starlight
- **Glowing Player Character**: Your avatar emits a soft cyan glow
- **Animated Objects**: Islands slowly rotate, flowers sway, orbs float and spin
- **Shadow Mapping**: Realistic shadows enhance depth perception

### 🎨 Art Style
- **Ethereal Color Palette**: Teals, purples, and golds create a dreamlike atmosphere
- **Low Poly Aesthetic**: Clean geometric shapes for a modern, minimalist look
- **Gradient UI**: Beautiful gradient text and buttons complement the visual theme

## Controls

| Key | Action |
|-----|--------|
| **W / ↑** | Move Forward |
| **S / ↓** | Move Backward |
| **A / ←** | Move Left |
| **D / →** | Move Right |
| **Space** | Ascend (Fly Up) |
| **Shift** | Descend (Fly Down) |
| **Mouse** | Look Around (after clicking to start) |

## How to Play

1. **Open the Game**: Open `index.html` in any modern web browser
2. **Start Your Journey**: Click the "Begin Journey" button
3. **Explore**: Use the controls to fly through the celestial gardens
4. **Collect Orbs**: Fly into the golden orbs to collect them and earn points
5. **Enjoy**: Experience the peaceful ambiance and beautiful visuals

## Technical Details

### Technologies Used
- **Three.js (r128)**: 3D graphics library for WebGL rendering
- **HTML5 Canvas**: Hardware-accelerated 3D rendering
- **Vanilla JavaScript**: No frameworks, pure JS implementation
- **CSS3**: Modern styling with gradients and animations

### Performance Optimizations
- **Efficient Geometry**: Low-poly models for smooth performance
- **Instanced Rendering**: Particle systems optimized for many objects
- **Frustum Culling**: Three.js automatically culls off-screen objects
- **Adaptive Quality**: Respects device pixel ratio for optimal sharpness

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with WebGL support

## File Structure

```
celestial-gardens/
├── index.html          # Main game file (all-in-one HTML/CSS/JS)
└── README.md           # This documentation file
```

## Customization Ideas

Want to make it your own? Here are some ideas:

1. **Add More Islands**: Increase the island count in the generation loop
2. **Change Colors**: Modify the HSL values for different color schemes
3. **Adjust Speed**: Tweak the `speed` variable in `updatePlayer()`
4. **Add Sound**: Integrate Web Audio API for ambient music and SFX
5. **Create Levels**: Add progression with increasing difficulty
6. **Multiplayer**: Implement WebSocket-based multiplayer exploration

## Future Enhancements

Potential features for future versions:

- 🎵 Ambient soundtrack and sound effects
- 🏆 Achievements and milestones
- 📸 Photo mode to capture beautiful moments
- 🌈 Weather effects (cosmic storms, aurora borealis)
- 🗺️ Mini-map for navigation
- 💫 Special power-ups (speed boost, orb magnet)
- 🎭 Different player skins/avatars
- 🌙 Day/night cycle

## Credits

Created as a dream game concept showcasing:
- Procedural world generation
- Third-person camera controls
- Collision detection
- Particle systems
- Dynamic lighting and shadows
- Smooth animation loops

## License

This project is open source and available for educational purposes. Feel free to modify, extend, and share!

---

**Enjoy your journey through the Celestial Gardens!** ✨🌌🌸
