import { Question } from '../models/Question.js';
import Answer from '../models/Answer.js';

// Get all questions with answers
export const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find()
      .populate('user', 'name avatar role')
      .populate({
        path: 'answers',
        populate: { path: 'instructor', select: 'name avatar role' },
      });

    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch questions" });
  }
};

// Create a question (Student only)
export const createQuestion = async (req, res) => {
  try {
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    if (req.user.role !== 'student') {
      return res.status(403).json({ message: "Only students can ask questions" });
    }

    const question = await Question.create({
      text: req.body.text,
      user: userId,
    });

    res.status(201).json(question);
  } catch (err) {
    res.status(400).json({ message: "Invalid question data" });
  }
};

// Create an answer (Instructor only)
export const createAnswer = async (req, res) => {
  try {
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    if (req.user.role !== 'instructor') {
      return res.status(403).json({ message: "Only instructors can answer" });
    }

    const question = await Question.findById(req.params.questionId);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    const answer = await Answer.create({
      text: req.body.text,
      instructor: userId,
      question: question._id,
    });

    question.answers.push(answer._id);
    await question.save();

    res.status(201).json(answer);
  } catch (err) {
    res.status(400).json({ message: "Invalid answer data" });
  }
};

// Like a question
export const likeQuestion = async (req, res) => {
  try {
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const question = await Question.findById(req.params.questionId);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    if (question.likes.includes(userId)) {
      question.likes = question.likes.filter(id => id.toString() !== userId.toString());
    } else {
      question.likes.push(userId);
    }

    await question.save();
    res.json(question);
  } catch (err) {
    res.status(500).json({ message: "Failed to like question" });
  }
};

// Like an answer
export const likeAnswer = async (req, res) => {
  try {
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const answer = await Answer.findById(req.params.answerId);
    if (!answer) {
      return res.status(404).json({ message: "Answer not found" });
    }

    if (answer.likes.includes(userId)) {
      answer.likes = answer.likes.filter(id => id.toString() !== userId.toString());
    } else {
      answer.likes.push(userId);
    }

    await answer.save();
    res.json(answer);
  } catch (err) {
    res.status(500).json({ message: "Failed to like answer" });
  }
};
