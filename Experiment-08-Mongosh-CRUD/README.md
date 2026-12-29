# Experiment-08-Mongosh-CRUD

## Student Details

- **Name:** Sudhanshu Joshi
- **Roll Number:** 2500320310130
- **Branch:** ECE-A

## Aim
Insert, find, update and delete using mongosh.

## Steps to run
```bash
mongosh crud.js
# Atlas: mongosh "YOUR_ATLAS_URI" crud.js
```

If you ran Experiment 7 first, its CSE001 record is also listed, so the final count is 5 instead of 4.

## Result
The script inserted five student records, found records with age greater than 20,
updated `CSE102` age from 21 to 22, and deleted `CSE104`.

```text
--- insertMany ---
5 records inserted

--- age > 20 ---
CSE102: Diya, age 21
CSE103: Kabir, age 22
CSE105: Rohan, age 23

--- updateOne ---
CSE102 age updated to 22

--- deleteOne ---
CSE104 deleted

Final records:
CSE001, CSE101, CSE102, CSE103, CSE105
```
