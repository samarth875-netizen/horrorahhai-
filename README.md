# HorrorAHH AI

Hi, I'm Samarth. This started as my Halloween-themed AI calculator for the 3amXBobaBash Delhi.
Now it's just a calculator on a dark desk that answers questions on its own screen.

## Live demo

[View the live project](https://horrorahhai-chi.vercel.app/)

## How it works

- The calculator object is **ready-made, not my code **: the model
  "Calculator" by Poly by Google (CC-BY 3.0), loaded with three.js' standard GLTFLoader.
- The answer is painted **into the model's own LCD texture**. On load, `horror.js`
  measures the exact screen quad from the texture pixels (the pale, cool-tinted region),
  then draws each answer into that quad on a live canvas used as the material's map.
  So the screen *is* part of the model: it moves, rotates and zooms with it, perfectly
  aligned at every angle — no HTML overlay floating on top.
- It does not move on its own. You drag it; that's the only motion (OrbitControls, no auto-rotate).
- One input box at the bottom. Type, press Enter, the answer prints on the LCD.


## Run locally

```
npm start
```

Needs a `.env` with `GROQ_API_KEY` (and optionally `GROQ_MODEL`). Node >= 20.12.

## Known quirks

- Long answers shrink to fit the LCD (down to a minimum font size); the screen doesn't scroll.
- The model's keys are decoration. The keyboard is the input.
- `public/` mirrors the root files because `server.js` serves from there while Vercel
  serves the root. Keep them in sync.
- The old Three.js box-calculator, the model-viewer overlay experiments and the ASCII-art
  haunt all live in git history.

## Credits

- Calculator model: [Poly by Google](https://poly.pizza/m/0yU6BDQRVYw), CC-BY 3.0.
- 3D loading/controls: [three.js](https://threejs.org/) (standard GLTFLoader + OrbitControls).
- Answers: [Groq](https://groq.com/).

## A.I 
yes, I used AI and something like knowing how to hide my API and some things, a little bit in HTML and a lot in Three.js. It was before, when I made the calculator by the AI and myself.

Now I changed the Three.js, which was mostly AI-made, into the Three.js I picked up from the web because it looked better. It was not AI-made and not slop, and that's what AI helped me with. I'm currently a new coder, so that's why I used AI. Any other asset is not made by AI. 

## Photos 
<img width="2240" height="1090" alt="Screenshot 2026-12-01 000124" src="https://github.com/user-attachments/assets/e1d0eed1-4599-4ede-afb6-3afd79241f0b" /> 
<img width="1830" height="964" alt="Screenshot 2026-12-01 000133" src="https://github.com/user-attachments/assets/e70e278d-afbb-4621-855b-4499d85c51da" /> 
<img width="2240" height="1082" alt="Screenshot 2026-12-01 000157" src="https://github.com/user-attachments/assets/816b8c11-4450-4a31-b46e-b76e4e0a8363" />

BYEEEEEEE>3

