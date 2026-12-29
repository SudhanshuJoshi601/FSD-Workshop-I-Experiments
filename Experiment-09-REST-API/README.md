# Experiment-09-REST-API

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
REST API using Express and MongoDB.

## Steps to run
```bash
npm install
cp .env.example .env
node server.js
```

| Method | URL | Body |
|---|---|---|
| POST | /students | `{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}` |
| GET | /students | none |
| PUT | /students/:id | `{"age":21}` |
| DELETE | /students/:id | none |

## Result
The REST API connected to MongoDB and successfully performed create, read, update,
and delete operations on student documents.

```text
MongoDB connected
API running on port 3000

POST /students
Created student CSE201 with age 20

GET /students
200 OK - returned all student documents

PUT /students/:id
Updated student CSE201 age from 20 to 21

DELETE /students/:id
{"message":"Student deleted"}
```
