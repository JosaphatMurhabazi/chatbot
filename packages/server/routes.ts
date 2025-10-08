import express from 'express';
import { chatController } from './controllers/chat.controller.ts';
import { reviewController } from './controllers/review.controller.ts';

const router = express.Router();

router.post('/api/chat', chatController.sendMessage);

router.get('/api/products/:id/reviews', reviewController.getReviews);
router.get(
   '/api/products/:id/reviews/summarize',
   reviewController.summarizeReviews
);

export default router;
