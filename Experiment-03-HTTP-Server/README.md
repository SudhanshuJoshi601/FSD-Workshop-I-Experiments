# Experiment-03-HTTP-Server

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
Basic HTTP server with status code and headers.

## Steps to run
```bash
node server.js
# open http://localhost:3000
```

## Result
The server started on port 3000 and returned a `200 OK` response with the
`Content-Type` and `X-Workshop` headers. The response body was `Hello World`.

```text
Server running at http://localhost:3000
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I
Content-Length: 11

Hello World
```
