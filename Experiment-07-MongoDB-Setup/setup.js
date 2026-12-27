db = db.getSiblingDB('studentDB');

if (!db.getCollectionNames().includes('students')) {
  printjson(db.createCollection('students'));
}
printjson(db.students.updateOne(
  { rollNo: 'CSE001' },
  { $set: { name: 'Aarav Sharma', age: 20, branch: 'CSE' } },
  { upsert: true }
));
printjson(db.students.find().toArray());
printjson(db.getCollectionNames());
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));
