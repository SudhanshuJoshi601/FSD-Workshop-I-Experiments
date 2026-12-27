import { writeFile, readFile, appendFile, unlink, mkdir, readdir, rmdir } from 'node:fs/promises';

const dir = 'demo-folder';
const file = `${dir}/notes.txt`;

try {
  await mkdir(dir, { recursive: true });            // create directory
  await writeFile(file, 'FSD Workshop-I\n');        // create file
  console.log('File created.');
  console.log('Original content:');
  console.log(await readFile(file, 'utf8'));        // read

  await appendFile(file, 'Learning Node.js file system module.\n'); // update
  console.log('Updated content:');
  console.log(await readFile(file, 'utf8'));
  console.log('Directory contents:', await readdir(dir));

  await unlink(file);                               // delete file
  console.log('File deleted.');
  await rmdir(dir);                                 // delete directory
  console.log('Directory deleted.');
} catch (error) {
  console.error('File system error:', error.message);
}
