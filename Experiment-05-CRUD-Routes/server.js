import http from 'node:http';

let students = [{ id: 1, name: 'Aarav', age: 20 }];

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  const data = JSON.parse(body);
  if (typeof data?.name !== 'string' || !data.name.trim() || !Number.isInteger(data.age) || data.age <= 0) {
    throw new Error('Invalid data');
  }
  return { name: data.name.trim(), age: data.age };
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const match = url.match(/^\/students\/(\d+)$/);

  try {
    if (method === 'GET' && url === '/students') return send(res, 200, students);

    if (method === 'POST' && url === '/students') {
      const student = { id: Date.now(), ...(await readBody(req)) };
      students.push(student);
      return send(res, 201, student);
    }

    if (match && (method === 'PUT' || method === 'DELETE')) {
      const student = students.find((s) => s.id === Number(match[1]));
      if (!student) return send(res, 404, { message: 'Student not found' });

      if (method === 'PUT') {
        Object.assign(student, await readBody(req));
        return send(res, 200, student);
      }
      students = students.filter((s) => s !== student);
      return send(res, 200, { message: 'Student deleted' });
    }

    send(res, 404, { message: 'Route not found' });
  } catch {
    send(res, 400, { message: 'Invalid JSON or data' });
  }
});

server.listen(3000, () => console.log('Server running at http://localhost:3000'));
