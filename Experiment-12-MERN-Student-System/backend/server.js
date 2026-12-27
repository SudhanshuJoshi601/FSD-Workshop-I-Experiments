import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1 },
    branch: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);
const Student = mongoose.model('Student', studentSchema);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/students', async (req, res, next) => {
  try {
    res.status(201).json(await Student.create(req.body));
  } catch (error) { next(error); }
});

app.get('/api/students', async (req, res, next) => {
  try {
    res.json(await Student.find());
  } catch (error) { next(error); }
});

app.put('/api/students/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) { next(error); }
});

app.delete('/api/students/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (error) { next(error); }
});

app.use((error, req, res, next) => {
  const badInput = ['ValidationError', 'CastError'].includes(error.name) || error.code === 11000 || error.status === 400;
  if (!badInput) console.error(error);
  res.status(badInput ? 400 : 500).json({ message: badInput ? error.message : 'Server error' });
});

const PORT = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
} catch (error) {
  console.error('Connection failed:', error.message);
  process.exit(1);
}
