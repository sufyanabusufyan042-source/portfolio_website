# Abu Sufyan Portfolio (Next.js + TypeScript + Express + MongoDB)

## Run locally
1. `cd server && cp .env.example .env` (put your MongoDB Atlas URI), then `npm install && npm run dev`
2. `cd client && cp .env.example .env.local`, then `npm install && npm run dev`
3. Put your CV at `client/public/cv.pdf`. Edit project links in `client/app/data.ts`.

## Deploy (free)
1. **MongoDB Atlas**: create a free cluster, add a database user, allow 0.0.0.0/0, copy the connection string.
2. **GitHub**: push this whole folder as one repo.
3. **Render** (backend): New Web Service, root dir `server`, build `npm install && npm run build`, start `npm start`. Env: `MONGODB_URI`, `CLIENT_URL` (your Vercel URL, set after step 4).
4. **Vercel** (frontend): import the repo, root dir `client`, env `NEXT_PUBLIC_API_URL` = your Render URL. Deploy.
5. Go back to Render and set `CLIENT_URL` to the Vercel URL, then redeploy.
