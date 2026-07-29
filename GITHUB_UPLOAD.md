# Upload Sprint 1 to GitHub

Repository:
`https://github.com/josesebastian445/cinefinder-pro`

## GitHub Desktop

1. Extract the ZIP.
2. Clone `josesebastian445/cinefinder-pro` in GitHub Desktop.
3. Copy all files from this project folder into the cloned repository.
4. Commit with: `Add CineFinder Pro Sprint 1`
5. Push origin.

## Command line

```bash
git clone https://github.com/josesebastian445/cinefinder-pro.git
cd cinefinder-pro
```

Copy these project files into the cloned folder, then:

```bash
git add .
git commit -m "Add CineFinder Pro Sprint 1"
git push origin main
```

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure `.env.local`:

```env
TMDB_ACCESS_TOKEN=your_tmdb_read_access_token
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
