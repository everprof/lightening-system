# Everprof Computer World frontend update

This update preserves the existing React/Vite structure, logo, lamp SVG artwork, fonts, and authentication layout.

## Updated files

- `src/App.jsx`: corrected the first light activation so cyan is selected first; added a soft scene wash and directional spill layer.
- `src/components/Lamp.jsx`: grouped the SVG light beam so it can move with the lamp head.
- `src/components/Lamp.css`: coordinated the head and beam rotation, refined the touch feedback, and retained the isolated touch button as the only lamp control.
- `src/styles/index.css`: refined the scene lighting and responsive layout.
- `src/components/AuthPanel.jsx`: changed the screen transition so the panel does not go blank between modes; added a brief client side checking state.
- `src/components/AuthPanel.css`: improved overlapping screen transitions, submission feedback, and compact desktop spacing.

## Important functionality note

The checking state is a frontend demonstration only. Login, account creation, persistent Remember me, and password reset email still require backend integration. No real account is created and no email is sent by this frontend.

## Install and run

From the project root:

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

`node_modules` is intentionally excluded from this archive. Install dependencies after extracting it.
