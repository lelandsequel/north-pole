# NORTH POLE

**AI you can audit — the guided walk.** Watch the whole factory end to end: decide → plan +
definition-of-done → it builds → the check **refuses** a stale-data build → the dangerous miss, up
close → sealed chain → the loop closes. Real, deterministic build-leg machinery — not a slideshow —
with a **signed receipt** at every step.

## Run it

```bash
git clone https://github.com/lelandsequel/north-pole.git
cd north-pole && npm install && npm run dev
```

Then open **http://localhost:3000** (it opens the walk at `/north-pole`). Behind a short access
code — provided separately.

## Under the glass

Deterministic engines in `lib/agility/` + `lib/build-leg/`. Plain language on the glass; the engine
names live only inside the in-app tour.

---

*JourdanLabs — deterministic intelligence, with receipts.*
