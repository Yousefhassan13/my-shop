import { useEffect, useState } from 'react';
import type { Product, Review } from '../../data/products.js';
import { ReviewsSchema } from '../../utils/schemas.js';
import { readStorage, writeStorage } from '../../utils/storage.js';

export function useReviews() {
  const [reviews, setReviews] = useState<Record<number, Review[]>>(() =>
    readStorage('reviews', {}, ReviewsSchema)
  );

  useEffect(() => {
    writeStorage('reviews', reviews, ReviewsSchema);
  }, [reviews]);

  function addReview(productId: Product['id'], review: Review) {
    setReviews((previousReviews) => ({
      ...previousReviews,
      [productId]: [...(previousReviews[productId] ?? []), review],
    }));
  }

  return { reviews, addReview };
}
