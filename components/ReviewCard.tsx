import Image from 'next/image';
import { Review } from '@/data/reviews';
import StarRating from './StarRating';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const formattedDate = new Date(review.date).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        {/* Avatar */}
        <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-primary-100">
          <Image
            src={review.avatar}
            alt={review.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-gray-900 text-lg">
            {review.name}
          </h4>
          <p className="text-sm text-gray-600 mb-2">
            {review.destination} 여행
          </p>
          <StarRating rating={review.rating} size="sm" />
        </div>

        {/* Date */}
        <div className="text-xs text-gray-500 flex-shrink-0">
          {formattedDate}
        </div>
      </div>

      {/* Travel Image */}
      {review.travelImage && (
        <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
          <Image
            src={review.travelImage}
            alt={`${review.destination} 여행 사진`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}

      {/* Comment */}
      <div className="flex-1">
        <p className="text-gray-700 leading-relaxed line-clamp-4">
          &ldquo;{review.comment}&rdquo;
        </p>
      </div>

      {/* Quote Icon */}
      <div className="mt-4 flex justify-end">
        <svg
          className="w-8 h-8 text-primary-200"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>
    </div>
  );
}
