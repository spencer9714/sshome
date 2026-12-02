import { airbnbUrl, stays } from '@/data/stays';
import type { GuestReview } from '@/data/stays';

export function ReviewCard({ review, stayName, compact = false }: { review: GuestReview; stayName?: string; compact?: boolean }) {
  const stay = stays.find((item) => stayName ? item.name === stayName : item.reviews.some((item) => item.text === review.text));
  const excerpt = review.text.length > 230 ? `${review.text.slice(0, 230).replace(/\s+\S*$/, '')}…` : review.text;
  return (
    <figure className="review-card flex flex-col">
      <p className="text-ember" role="img" aria-label={`Rated ${review.rating} out of 5`}>
        {'★'.repeat(review.rating)}
      </p>
      <blockquote className="mt-3 flex-1 leading-relaxed">{compact ? excerpt : review.text}</blockquote>
      {compact && excerpt !== review.text && <details className="mt-4 text-sm text-stone"><summary className="cursor-pointer underline underline-offset-4">Read the full review</summary><p className="mt-3 leading-relaxed">{review.text}</p></details>}
      <figcaption className="mt-5 text-sm text-stone">
        <span className="font-medium text-ink">{review.initial}</span> · {review.dateLabel} · {stayName ?? review.context}
      </figcaption>
      {stay && <a href={airbnbUrl(stay)} data-airbnb-intent="reviews" data-booking-placement="review-card" className="mt-3 text-sm underline hover:text-ember">Read reviews on Airbnb</a>}
    </figure>
  );
}
