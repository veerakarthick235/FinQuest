import mongoose from 'mongoose';

const questionSchema = mongoose.Schema({
  questionText: { type: String, required: true },
  answerOptions: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
});

const questSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  level: { type: Number, required: true },
  questions: [questionSchema],
});

const Quest = mongoose.model('Quest', questSchema);

export default Quest;