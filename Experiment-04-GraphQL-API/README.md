# Experiment-04-GraphQL-API

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
Basic GraphQL API with Express.

## Steps to run
```bash
npm install
node server.js
# open http://localhost:4000/graphql
```

Queries:
```graphql
query { students { id name age branch } }
query { student(id: "1") { name branch } }
```
graphql is kept at version 15 because express-graphql does not support 16.

## Result
The GraphQL server started on port 4000 and returned all student records for the
`students` query.

```text
GraphQL at http://localhost:4000/graphql

{
  "data": {
    "students": [
      {
        "id": "1",
        "name": "Aarav",
        "age": 20,
        "branch": "CSE"
      },
      {
        "id": "2",
        "name": "Diya",
        "age": 21,
        "branch": "IT"
      }
    ]
  }
}
```
