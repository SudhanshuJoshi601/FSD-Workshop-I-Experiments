import { useState } from 'react';

const empty = { rollNo: '', name: '', age: '', branch: '' };
const labels = { rollNo: 'Roll number', name: 'Name', age: 'Age', branch: 'Branch' };

export default function StudentForm({ onAdd }) {
  const [form, setForm] = useState(empty);

  async function submit(e) {
    e.preventDefault();
    const ok = await onAdd({ ...form, age: Number(form.age) });
    if (ok) setForm(empty);
  }

  return (
    <form onSubmit={submit}>
      {Object.keys(empty).map((key) => (
        <label key={key}>
          {labels[key]}
          <input
            required
            type={key === 'age' ? 'number' : 'text'}
            min={key === 'age' ? 1 : undefined}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        </label>
      ))}
      <button type="submit">Add student</button>
    </form>
  );
}
