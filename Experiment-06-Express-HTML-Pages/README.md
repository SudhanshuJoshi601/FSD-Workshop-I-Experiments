# Experiment-06-Express-HTML-Pages

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
Serve separate HTML files for /, /about and /contact.

## Steps to run
```bash
npm install
node server.js
```

## Result
The Express server started on port 3000 and served separate HTML pages for the
home, about, and contact routes. An unknown route returned a 404 response.

```text
GET /
Home Page
Welcome to FSD Workshop-I.

GET /about
About Page
This site is served by Express using the fs module.

GET /contact
Contact Page
Email: student@example.com

GET /missing
Status: 404
Page not found
```
