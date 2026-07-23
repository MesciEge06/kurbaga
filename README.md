# Frog's Journey Home 🐸

A 3D browser game developed with Three.js, where a tiny frog tries to make its way back home by crossing a dangerous pond.

---

## 📖 Story

A tiny frog wants to return to its home on the other side of the pond, where delicious flies await. To get there safely, it must jump across lily pads without falling into the water, collect flies along the way, and reach its home.

---

## 🎮 Controls

* **Keyboard:**

  * **W / Up Arrow:** Jump Forward
  * **S / Down Arrow:** Jump Backward
  * **A / Left Arrow:** Jump Left
  * **D / Right Arrow:** Jump Right
* **Mobile / Touch Devices:** Use the on-screen D-Pad buttons to control the frog.

---

## 🚀 How to Run

1. Open the project folder using a local web server (Live Server, `npx serve`, Python `http.server`, etc.).
2. Launch the `index.html` file in a modern web browser (Chrome, Edge, Firefox, etc.).
3. Click the **"START GAME"** button on the main menu to begin playing.

---

## 🛠️ Technologies Used

* **HTML5 & CSS3:** Responsive UI, glassmorphism interface, and animations.
* **JavaScript (ES6 Modules):** Object-oriented game architecture.
* **Three.js (r128):** 3D scene rendering, perspective camera, lighting, shadows, and geometry.
* **Web Audio API:** Procedural sound synthesis without external audio files (jumping, water splash, fly collection, victory, and game over sounds).

---

## 👥 Team Members & Responsibilities

| Team Member                          | Responsibility                                                                                                 |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| **3D Environment & Visual Designer** | Pond, Lily Pads, Day/Night Mode, Lighting (`world.js`)                                                         |
| **Character & Animation Developer**  | Low-poly Frog Model, Jump Animation, Water Sinking Animation (`frog.js`)                                       |
| **Gameplay & Logic Developer**       | Grid-based Movement, Collision Detection, Fly Collection, Health & Score System (`game.js`, `collectibles.js`) |
| **UI, Audio & Testing Developer**    | HUD, Modals, Touch Controls, Web Audio Synthesizer (`ui.js`, `audio.js`, `input.js`)                           |

---

## ⭐ Bonus Features

* 🔊 **Web Audio API Sound Effects:** Jumping, water splash, fly collection, and game over sounds.
* 🌙 **Day/Night Mode:** Instantly switch between day and night themes using the sun/moon button in the HUD.
* 📱 **Mobile Touch D-Pad:** On-screen directional controls for mobile devices.
* 🏆 **High Score System:** Saves the highest score using `localStorage`.
* 📶 **Multi-Level System:** Multiple stages with increasing difficulty and level progression.

---

## 🔮 Future Improvements

* Moving logs, floating fish, and other dynamic water obstacles.
* Online leaderboard integration.
* Unlockable frog skins and cosmetic customization.

