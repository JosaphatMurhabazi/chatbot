import type { Review } from '../generated/prisma';
import { reviewRepository } from '../repositories/review.repository.ts';

export const reviewService = {
   async getReviews(productId: number): Promise<Review[]> {
      return reviewRepository.getReviews(productId);
   },
};
