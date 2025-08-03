import express from 'express';
import {
  getQuestions,
  createQuestion,
  createAnswer,
  likeQuestion,
  likeAnswer,
} from '../controller/questionController.js';
import { isAuthenticated } from '../middlewares/isAuthenticated.js';

const router = express.Router();

// Questions
router.route('/questions')
  .get(getQuestions)
  .post(isAuthenticated, createQuestion);

// Answers
router.post('/questions/:questionId/answers', isAuthenticated, createAnswer);

// Likes
router.put('/questions/:questionId/like', isAuthenticated, likeQuestion);
router.put('/answers/:answerId/like', isAuthenticated, likeAnswer);

export default router;