# Women Support and Awareness Portal (MERN)

Visitors can browse, search and filter information on women's rights, government schemes,
helplines and support organizations. An admin can log in to add, edit and delete it.

## Tech stack
MongoDB (Mongoose), Express, React (Vite, React Router), Node.js, bcryptjs, JWT.

## Run locally
You need Node.js 18+ and MongoDB (local, or a free MongoDB Atlas cluster).

```bash
# Terminal 1: backend
cd server
npm install
cp .env.example .env     # set MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run create-admin     # run once
npm run seed             # adds 8 sample resources
npm run dev              # http://localhost:5000

# Terminal 2: frontend
cd client
npm install
cp .env.example .env
npm run dev              # http://localhost:5173
```
On Windows Command Prompt use `copy` instead of `cp`.

## API
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/login | Public |
| GET | /api/resources?search=&category= | Public |
| GET | /api/resources/:id | Public |
| POST | /api/resources | Admin |
| PUT | /api/resources/:id | Admin |
| DELETE | /api/resources/:id | Admin |

Category values: `Rights`, `Scheme`, `Helpline`, `Organization`.

## Test in Postman
Import `postman_collection.json`, put your admin email and password in request 1,
then run the requests in order. Requests 7 and 8 should fail with 401 and 400.

## Upload to GitHub
Create an empty repository on GitHub, then from this folder:
```bash
git init
git add .
git commit -m "Women Support and Awareness Portal"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/women-support-portal.git
git push -u origin main
```
`.env` files are in `.gitignore`. Never commit them.

## Deploy
1. **MongoDB Atlas:** create a free cluster and database user, allow network access
   (0.0.0.0/0 is the simple option for a student demo), copy the connection string
   and add the database name `women_support` before the `?`.
2. **Backend on Render:** new Web Service, root directory `server`, build `npm install`,
   start `npm start`. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
3. **Frontend on Vercel:** import the repo, root directory `client`, set
   `VITE_API_URL` to the Render URL (no trailing slash).
4. Set `CLIENT_URL` on Render to the Vercel URL (no trailing slash) and redeploy.
5. Run `create-admin` and `seed` on your computer with `MONGO_URI` pointing to Atlas.

## Security notes
Passwords are hashed with bcrypt. Write APIs require a valid admin JWT. The token is kept
in localStorage for simplicity. A production app should also rate-limit the login route.

## Sample data
Verify all numbers and links on official websites before real use.

## AI tools used
| # | Task | Prompt | How the output was checked |
|---|---|---|---|
| 1 | Code generation | The full project requirement was pasted into Claude | _Add your checks, e.g. Postman results_ |
| 2 | README | Generated with the project in the same request | _Add: did each setup step work as written?_ |
| 3 | Debugging | _Add your prompt when you fix an error or improve something_ | _Add how you confirmed the fix_ |
