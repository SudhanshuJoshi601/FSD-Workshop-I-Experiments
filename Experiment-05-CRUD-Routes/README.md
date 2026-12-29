# Experiment-05-CRUD-Routes

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
GET, POST, PUT and DELETE routes using the http module.

## Steps to run
```bash
node server.js
```

Postman (Body > raw > JSON):
- GET /students
- POST /students `{"name":"Diya","age":21}`
- PUT /students/{id} `{"name":"Diya Sharma","age":22}`
- DELETE /students/{id}

## Result
The server started on port 3000 and successfully handled all four CRUD operations.

```text
GET /students
[{"id":1,"name":"Aarav","age":20}]

POST /students
{"id":1798353323882,"name":"Diya","age":21}

PUT /students/1
{"id":1,"name":"Diya Sharma","age":22}

DELETE /students/<id>
{"message":"Student deleted"}
```
