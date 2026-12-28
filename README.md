# PIP-CO Startup Systems for the Pip-Boy 3000 Mk V

**Version 1.1.0** | Custom boot animations | Wand Company Pip-Boy 3000 Mk V

**PIP-CO Startup Systems** replaces the stock Pip-Boy boot animation with a Fallout-themed startup of your choice. Pick one in the app, and it plays instead of the stock boot movie. Pick **Default Bootup** to go back to the stock one.

Every startup is a short video that the Pip-Boy plays itself, with its own sound, so it needs almost no memory and shows in your Pip-Boy's display colour. Many of them open with a terminal typing its own login, date and story, then show the emblem or character. Every video is 385x320, the same size as the Mk V's own boot movie, so it fills the whole screen. Nothing is squeezed: the terminal text keeps its normal size, and a logo that is wider than the screen is made a little smaller, evenly in both directions.

## Startups

**Special Bootups**

- Vault Girl
- Deathclaw Girl
- Mister Handy
- Mister uhhh Handy?
- Sexy Vault Girl

**Faction Bootups**

- Enclave Phase 2
- Brotherhood of Steel
- The Minutemen
- The Institute
- NCR
- Caesar's Legion
- The Railroad
- Great Khans
- Gunners
- The Kings
- Tunnel Snakes
- Mothman
- Vault-Tec

**NPC Bootups**

- Classic Mr. House
- Classic Mr. House Animated
- Classic Mr. House Fully Animated
- Dogmeat
- Mr. House (TV Show)
- Yes Man

**Fallout OS**

- RobCo Industries
- Vault-Tec Industries
- West Tek
- General Atomics International
- Hallucigen
- Poseidon Energy
- Mass Fusion
- Red Rocket
- Chryslus Motors
- Nuka-Cola
- Abraxodyne
- Super-Duper Mart
- Pulowski Preservation Services

The Fallout OS startups look like the boot screen of a Fallout company, all in the same layout: the company's logo (each logo has its own animation), a loading bar with three sliding blocks, a short caption and a small copyright line, then the chime. Every one of them begins with the PIP-CO BIOS screen: the PIP-CO Startup Systems logo and a typed list of the Pip-Boy's own parts (processor, memory test, SD card, display, audio, radio, battery, system version), typed with the real keyboard sound; then the screen scrolls away and the company's boot screen starts. Each one runs about 24 seconds in all.

**Custom Bootups**

To use your own video, first convert it at <https://www.pip-boy.com/tools/video-converter>. It makes an `.avi` that the Pip-Boy can play. Then put that `.avi` in `USER/STARTUP_ANIMATIONS/` and the menu finds it by itself each time it opens. Every `.avi` converted that way is picked up, sorted by name, each one named after its file (underscores become spaces), with room for up to 30. The best custom resolution I recommend is 405x245; a smaller video is shown in the middle of the screen.

A video that was not converted there may be listed but will not play: the original bootup plays instead.

A category with nothing in it is hidden. If a video file is missing, that startup is not offered.

## Install

Copy the `APPINFO` and `USER` folders to the root of the Pip-Boy's SD card (merge them with the folders that are already there), then open **PIP-CO Startup Systems** from INV > APPS. The videos add up to about 67 MB.

The app is `USER/startupanimations.js`. The boot wrapper `STARTUP_RUNTIME.min.js`, the logo `TITLE.bin` and the videos go in `USER/STARTUP_ANIMATIONS/`.

## Controls

| Control | Action |
| --- | --- |
| Left wheel, turn | Move through the list (the other wheel moves too) |
| Left wheel, press | Open a category entry or choose a row |
| Left wheel, hold 2 s | Leave the app (from any screen) |
| Right wheel, turn | Move through the list |
| Torch button | Change the screen brightness |
| Power button | Sleep (the app closes itself) |

Pressing the wheel on a startup opens its own screen with **Preview**, **Select** and **< Back**. Preview plays that startup now, with its sound; turn or press either wheel to stop it. Select makes it the startup and goes back to the list, where the left side shows which bootup is enabled and how long the one you are on runs. A scroll bar at the right edge shows where you are in the list.

## How it works

Choosing a startup puts a small wrapper in place of the Pip-Boy's own boot-animation function, so your startup plays instead of the stock boot movie. When your startup ends, the Pip-Boy waits 2 seconds on its last picture and opens the main menu: the Vault Boy "Success!" screen that the stock boot shows after its movie, and the done sound that goes with it, are left out, because your startup takes the place of the whole stock boot. With **Default Bootup** the stock boot is untouched, Vault Boy included. The choice is kept in memory, so it lasts until the Pip-Boy restarts. **Default Bootup** puts the stock one back. When you leave the app its screen and code are given back; only the small wrapper stays in memory. Files that only sit on the SD card, like the startups, use no memory until one plays.

## Source

`src/` holds the readable sources of the app (`APP.js`) and the boot wrapper (`STARTUP_RUNTIME.js`). The installed files are these, minified; the app is also shortened.

## Credits

- Original PIP-CO Startup Systems menu and boot runtime: @LlamaYeYe
- Vault Girl art: @Peargor
- Mister uhhh Handy?: an idea from @Aidan's Lab
- Sexy Vault Girl: an idea from Pip-man
