# NOVA LANCER

**English** | [日本語](README.ja.md)

![The Lancer squadron flying in formation over a sunset sea](docs/screenshots/hero.jpg)

**▶ Play in your browser: https://tanuu5.github.io/nova-lancer/**

Built with **Claude Code × Claude Opus 5.5 (MAX)** from a single request, in about 1 hour 40 minutes (token usage is listed under [About the making](#about-the-making)).

An original 3D rail shooter in the style of Star Fox, built from scratch for the browser.
It renders with Three.js, and the terrain, sea, sky, ships and bosses are all generated in code. The music, sound effects and the characters' radio voices (blip sounds) are synthesized on the fly with Web Audio, so the game uses no image or audio files at all.

The game is playable in **English and Japanese**. It picks the language from your browser the first time it starts, and you can switch at any time under **SETTINGS → LANGUAGE**.

| | |
| --- | --- |
| ![A battle over the sea, aiming twin lasers at an enemy formation](docs/screenshots/ocean.jpg) | ![A red-rock canyon with a toppling rock pillar](docs/screenshots/canyon.jpg) |
| ![A fortress city at night with glowing neon](docs/screenshots/fortress.jpg) | ![The sea-dragon boss Mizuchi rising from the ocean](docs/screenshots/boss-rise.jpg) |

## Stages

**MISSION 01 "AZURE COAST"** (about 3 minutes + boss fight)

1. **Sunset sea**: rock arches, rock pillars jutting out of the water, enemy fighters flying in formation, and a wingman to rescue from pursuers
2. **Red-rock canyon**: a winding gorge, toppling rock pillars, turrets on a bridge, and mines
3. **Fortress city at night**: neon skyscrapers, anti-aircraft fire, and energy gates
4. **Boss "Mizuchi"**: a mechanical sea dragon that surfaces from the ocean. Destroy the turrets on its back to expose its weak point, the core in its mouth. Watch out for its sweeping beam and homing missiles

![Mizuchi firing its sweeping beam, the core in its mouth glowing](docs/screenshots/boss-beam.jpg)

## Features

- Charge shot (hold fire) to lock on and take down groups of enemies with homing shots
- Smart bombs, rolls (deflect enemy fire), boost and brake
- Rings (restore shield), gold rings (3 raise your max shield, 3 more give a 1UP), laser upgrades, and checkpoints
- Radio chatter from three wingmen (Kota, Gantetsu and Rio) and HQ (Commander Hou). Their portraits move their mouths as they talk
- Launch sequence, boss entrance, a circling camera after victory, and a results screen (rank, medal, saved high score)
- Three difficulty levels; plays with keyboard, mouse, gamepad, or touch on phones
- English and Japanese text, switchable in the settings
- Lowers the rendering resolution automatically on slower machines (you can also lock the quality in the settings)

## Controls

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Move | W A S D / arrow keys | Left stick / D-pad |
| Shot (hold to charge → release to fire lock-on shots) | J / Space / Z / left click | A |
| Smart bomb (press again to detonate immediately) | K / B / X / right click | B / Y |
| Boost | L / Shift / C | R2 |
| Brake | I / V | L2 / X |
| Roll (double-tap; hold to bank the ship into a sharp turn) | Q / E (U / O) | L1 / R1 |
| Pause | Esc / P | Start |

On phones, drag on the lower left of the screen to move, and use the buttons on the lower right for everything else (the title screen's CONTROLS page lists the touch controls).
Because of how browsers work, sound starts only after your first key press or click (tap) on the page.

## About the making

Concept and direction: **Tanu**　/　Development: **Claude Code (Claude Opus 5.5, reasoning level MAX)**

The first request was just this one sentence (translated from Japanese):

> Could you make a game like Star Fox, using Three.js or something (doesn't have to be that)? I'd like it to be as rich in quality as possible.

Claude carried out the design, code, presentation and testing as one continuous piece of work. The music and sound effects, and the radio portraits, were handed to two sub-agents working in parallel, while the main agent built the 3D parts in the meantime.
So that the game could be checked even without a display, Claude added a way to advance the game one frame at a time and an autopilot test pilot that chases and shoots enemies, and used them to play through the whole mission from start to finish.

### Opus 5.5 (MAX) token usage (building the game itself, from the one request)

| Item | Value |
| --- | --- |
| Build time | About 1 hour 40 minutes |
| API calls | 312 (main 219 / music and sound effects 51 / portraits 42) |
| Output tokens | About 1.2 million (of which about 780,000 thinking) |
| Total tokens processed | About 148 million |
| └ of which re-read from cache | About 145 million (98%) |
| └ written to cache | About 1.54 million |
| Source code | About 9,600 lines (16 JavaScript files + HTML/CSS) |

Most of the processing is "re-reading the conversation history from the cache". Cache reads are priced far below normal input, so this is much lighter than the raw numbers suggest.
This table does not include the work of publishing the game to GitHub after it was finished.

## Changelog

- **2026-12-17**: Added English. The game now shows its text in either English or Japanese, one language at a time, chosen from the browser's language on first start and switchable under SETTINGS → LANGUAGE. The README is now in English, with the Japanese version in [README.ja.md](README.ja.md).
- **2026-10-06**: After the opening section, the wingmen (Kota, Gantetsu and Rio) now fly behind your ship. They usually give covering fire from off-screen and occasionally come forward one at a time (sometimes when they talk on the radio). They still appear in front, as before, when Kota is being chased by enemies, when the boss appears, and when you clear the mission. A copyright notice (© 2026 Tanu) was also added to the title screen.
- **2026-09-27**: Fixed the layout of the CONTROLS screen and of the "MISSION COMPLETE" display on clearing the mission, which were broken on phones ("MISSION COMPLETE" was also laid out in a single row of letters on PC). On phones, the CONTROLS screen now shows the touch controls first, and the control hints right after a mission starts no longer overlap the mission name.
- **2026-09-26**: Fixed normal shots, enemy laser shots and the boss's sweeping beam not being drawn on screen (found by playing after release). Normal shots were also made a little slower, longer and thicker, with glowing tips, so they are easier to see.
- **2026-09-24**: Released

## Development

```bash
npm install
npm run build   # generates index.html (a single self-contained file)
npm run dev     # watches the sources and makes development builds (with source maps)
```

`index.html` is generated by the build, and GitHub Pages serves it as-is. It bundles three.js into a single file, so you can also download it and double-click it to play (only the fonts are loaded from Google Fonts).

In a development build (`npm run dev` or `node tools/build.mjs --dev`), the following test functions are available from the browser console.

- `__jump(distance)`: start from any point in the stage (e.g. `__jump(10600)` starts just before the boss)
- `__step(frames)`: advance the game by the given number of frames
- `__bot(frames)`: advance with the autopilot that chases and shoots enemies

### Files

| File | Contents |
| --- | --- |
| `src/main.js` | Startup, game state transitions, main loop, cinematic cameras |
| `src/gfx.js` | Renderer, post-processing (bloom, chromatic aberration, lens flares, etc.), sky, atmospheric fog, environment map |
| `src/world.js` | Rail path, streamed terrain generation, sea, clouds, decorations, time-of-day colors |
| `src/ship.js` | Player ship model, flight and damage, chase camera |
| `src/weapons.js` | Lasers, charge shot and lock-on, bombs, enemy shots |
| `src/enemies.js` | Enemy models, movement and attacks |
| `src/boss.js` | Boss "Mizuchi" |
| `src/wingmen.js` | Wingman AI |
| `src/props.js` | Rings, items, rock arches, rock pillars, bridges, towers, energy gates |
| `src/level.js` | Stage progression (enemy spawns, radio, tutorial) |
| `src/hud.js` | HUD, radio window, menus, results, touch controls |
| `src/i18n.js` | Language setting (English / Japanese) and text lookup |
| `src/audio.js` | Synthesis of music, sound effects and character voices |
| `src/portraits.js` | Radio window portraits (SVG) |
| `src/template.html` | HTML and CSS (scripts are embedded at build time) |

## Credits and license

- Code: MIT License ([LICENSE](LICENSE))
- 3D rendering: [three.js](https://threejs.org/) (MIT License, bundled in `index.html`)
- Fonts: Russo One, Oxanium, M PLUS 1, DotGothic16 (Google Fonts, SIL Open Font License)
- All characters, ships, music and stages are original to this game. It is not affiliated with Nintendo's Star Fox series and uses none of that series' names, characters, music or assets.
