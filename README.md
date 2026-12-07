# itis3135-react

My ITIS 3135 course site's Home, Contract, Introduction and About pages rebuilt in
React with Vite. It uses the same stylesheet and content as the regular site.

- `src/components/Header.jsx` and `Footer.jsx`: shared header and footer on every page
- `src/pages/`: one component per page; each sets the browser tab title when it loads
- `src/App.jsx`: React Router (HashRouter) switches pages without reloading
- `src/styles/default.css`: the same stylesheet as the course site
- `public/images/`: favicon and introduction photo

## Run it

```
npm install
npm run dev      # local preview
npm run build    # makes the dist/ folder to deploy
```

Designed and built by Yasmine Chiboub (Chiboub Web Solutions).
# itis3135-react
