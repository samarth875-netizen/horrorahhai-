# HorrorAHH AI

Hi, I'm Samarth. This started as my Halloween-themed AI calculator for the 3amXBobaBash Delhi.
Now it's just a calculator on a dark desk that answers questions on its own screen.

## Live demo

[View the live project](https://horrorahhai-cbtf1v9rt-asamarth875-1981s-projects.vercel.app/)

## How it works

- The calculator object is **ready-made, not my code and not AI code**: the model
  "Calculator" by Poly by Google (CC-BY 3.0), loaded with three.js' standard GLTFLoader.
- The answer is painted **into the model's own LCD texture**. On load, `horror.js`
  measures the exact screen quad from the texture pixels (the pale, cool-tinted region),
  then draws each answer into that quad on a live canvas used as the material's map.
  So the screen *is* part of the model: it moves, rotates and zooms with it, perfectly
  aligned at every angle — no HTML overlay floating on top.
- It does not move on its own. You drag it; that's the only motion (OrbitControls, no auto-rotate).
- One input box at the bottom. Type, press Enter, the answer prints on the LCD.
- `api/chat.js` (Vercel) and `server.js` (local) forward the question to Groq with the
  system prompt in `persona.js`, which keeps "big teach" in character.

## Run locally

```
npm start
```

Needs a `.env` with `GROQ_API_KEY` (and optionally `GROQ_MODEL`). Node >= 20.12.

## Deploy on Vercel

1. Import the GitHub repository into Vercel.
2. Add `GROQ_API_KEY` under Project Settings > Environment Variables.
3. Optionally add `GROQ_MODEL`.
4. Redeploy. Root files are served statically; `api/chat.js` is the function.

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
- ASCII background art (v1): made with help from [Jassi](https://jassi.jassi.dev/).

## A.I 
yes, I used AI for hiding my API and some parts of Three.js, but it was not one-prompt generation. It took me time. AI guided me through these things, not AI made it. It told me what I should write, how I should make it, and mainly how to hide the API. 


But I have made a lot more changes in it, as in the project I made in BobabashXdelhi was just calculator. While this, my project features ASIIC background and flickering lights, and the most important thing: the API is hidden. and also he threejs is more better 

Update (v2): the ASCII background and flickering lights were later removed, and the hand-built
Three.js calculator was replaced with a ready-made model whose LCD texture carries the answers.
The API key still lives only in server-side environment variables, never in the repo.
