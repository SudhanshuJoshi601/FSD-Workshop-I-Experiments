db = db.getSiblingDB('studentDB');
const rolls = ['CSE101', 'CSE102', 'CSE103', 'CSE104', 'CSE105'];
db.students.deleteMany({ rollNo: { $in: rolls } }); // allows re-running

print('--- insertMany ---');
printjson(db.students.insertMany([
  { rollNo: 'CSE101', name: 'Aman',  age: 19, branch: 'CSE' },
  { rollNo: 'CSE102', name: 'Diya',  age: 21, branch: 'CSE' },
  { rollNo: 'CSE103', name: 'Kabir', age: 22, branch: 'IT' },
  { rollNo: 'CSE104', name: 'Meera', age: 20, branch: 'ECE' },
  { rollNo: 'CSE105', name: 'Rohan', age: 23, branch: 'IT' },
]));

print('--- all students ---');
printjson(db.students.find().toArray());

print('--- age > 20 ---');
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

print('--- updateOne ---');
printjson(db.students.updateOne({ rollNo: 'CSE102' }, { $set: { age: 22 } }));
printjson(db.students.findOne({ rollNo: 'CSE102' }));

print('--- deleteOne ---');
printjson(db.students.findOne({ rollNo: 'CSE104' }));
printjson(db.students.deleteOne({ rollNo: 'CSE104' }));
printjson(db.students.find().toArray());
