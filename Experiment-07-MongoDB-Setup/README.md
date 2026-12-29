# Experiment-07-MongoDB-Setup

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
Create database studentDB with collection students.

## Steps to run
```bash
mongosh setup.js
# Atlas: mongosh "YOUR_ATLAS_URI" setup.js
```

Manual commands for the record:
```js
use studentDB
db.createCollection("students")
db.students.insertOne({ rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" })
db.students.find()
show dbs
show collections
```

## Result
The `studentDB` database and `students` collection were created successfully.
A student record with roll number `CSE001` was inserted using an upsert operation.

```text
{
  acknowledged: true,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 1
}

[
  {
    rollNo: 'CSE001',
    age: 20,
    branch: 'CSE',
    name: 'Aarav Sharma'
  }
]

['students']
```
