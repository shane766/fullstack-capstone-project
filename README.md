# fullstack-capstone-project

GiftLink, the final project for the **JavaScript Full Stack Capstone** course (IBM, Coursera).

A community gift-sharing platform built as a full-stack MERN application.

## Structure

| Folder | Contents |
|--------|----------|
| `giftlink-backend/` | Node.js + Express API, MongoDB, JWT auth (`app.js`, `models/db.js`, `routes/*`) |
| `sentiment/` | Sentiment-analysis microservice using the `natural` npm package |
| `giftlink-frontend/` | React front end (`RegisterPage.js`, `LoginPage.js`) |
| `docs/` | Deployed landing page (GitHub Pages) |
| `.github/workflows/` | CI/CD pipeline |
| `user-story.md` | User story template |

## Run the backend

```bash
cd giftlink-backend
npm install
node util/import-mongo/index.js   # imports 16 gift documents
node app.js                       # serves /api/gifts, /api/search, /api/auth
```
