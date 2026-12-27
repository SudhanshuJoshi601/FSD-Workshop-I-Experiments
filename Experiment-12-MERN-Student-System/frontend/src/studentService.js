const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

async function request(path, options) {
  const res = await fetch(`${BASE}/api/students${path}`, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export const getStudents = () => request('');
export const addStudent = (student) =>
  request('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(student) });
export const deleteStudent = (id) => request(`/${id}`, { method: 'DELETE' });
