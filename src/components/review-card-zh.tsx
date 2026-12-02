import { reviewContextZh } from '@/data/stays-zh';
import type { GuestReview } from '@/data/stays';

export function ReviewCardZh({ review, translation, stayName, compact = false }: { review: GuestReview; translation: string; stayName?: string; compact?: boolean }) {
  const [year, month] = review.date.split('-');
  const excerpt = translation.length > 95 ? `${translation.slice(0, 95)}…` : translation;
  return (
    <figure className="review-card flex flex-col">
      <p className="text-ember" role="img" aria-label={`${review.rating} 星（滿分 5 星）`}>
        {'★'.repeat(review.rating)}
      </p>
      <blockquote className="mt-3 flex-1 leading-relaxed">{compact ? excerpt : translation}</blockquote>
      {compact && excerpt !== translation && <details className="mt-4 text-sm text-stone"><summary className="cursor-pointer underline underline-offset-4">閱讀完整翻譯</summary><p className="mt-3 leading-relaxed">{translation}</p></details>}
      <figcaption className="mt-5 text-sm text-stone">
        <span className="font-medium text-ink">{review.initial}</span> · {year} 年 {Number(month)} 月 · {stayName ?? reviewContextZh[review.context] ?? review.context}
      </figcaption>
      <details className="mt-3 text-sm text-stone">
        <summary className="cursor-pointer py-1 underline">查看 Airbnb 英文原文</summary>
        <p lang="en" className="mt-2 leading-relaxed">{review.text}</p>
      </details>
    </figure>
  );
}
