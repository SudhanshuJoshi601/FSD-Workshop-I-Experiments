import { useEffect, useState } from 'react';
import StudentForm from './StudentForm.jsx';
import { getStudents, addStudent, deleteStudent } from './studentService.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState('');

  const load = async () => setStudents(await getStudents());

  useEffect(() => {
    load().catch((e) => setMessage(e.message));
  }, []);

  async function run(action, success) {
    try {
      await action();
      await load();
      setMessage(success);
      return true;
    } catch (e) {
      setMessage(e.message);
      return false;
    }
  }

  return (
    <main>
      <h1>Student Management System</h1>
      <StudentForm onAdd={(s) => run(() => addStudent(s), 'Student added')} />
      <p role="status">{message}</p>
      <h2>Students ({students.length})</h2>
      {students.length === 0 && <p>No students yet. Add one using the form above.</p>}
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            <span>{s.rollNo}, {s.name}, {s.age}, {s.branch}</span>
            <button onClick={() => run(() => deleteStudent(s._id), 'Student deleted')}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
