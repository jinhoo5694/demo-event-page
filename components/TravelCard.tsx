import Image from 'next/image';
import { TravelPackage } from '@/data/types';
import Card from './Card';
import Badge from './Badge';
import Button from './Button';

interface TravelCardProps {
  package_data: TravelPackage;
  onViewDetails?: (id: string) => void;
}

export default function TravelCard({ package_data, onViewDetails }: TravelCardProps) {
  const discountRate = Math.round(
    ((package_data.price - package_data.discountPrice) / package_data.price) * 100
  );

  const handleClick = () => {
    if (onViewDetails) {
      onViewDetails(package_data.id);
    }
  };

  return (
    <Card hoverable className="group">
      <div className="relative">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <Image
            src={package_data.image}
            alt={package_data.destination}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {package_data.isPopular && (
              <Badge variant="popular">인기</Badge>
            )}
            {package_data.isNew && (
              <Badge variant="new">NEW</Badge>
            )}
            <Badge variant="discount">-{discountRate}%</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
            {package_data.destination}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {package_data.description}
          </p>

          {/* Duration & Rating */}
          <div className="flex items-center gap-3 mb-4 text-sm">
            <div className="flex items-center text-gray-700">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {package_data.duration}
            </div>
            <div className="flex items-center text-secondary-600">
              <svg className="w-4 h-4 mr-1 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {package_data.rating} ({package_data.reviews})
            </div>
          </div>

          {/* Includes */}
          <div className="flex flex-wrap gap-2 mb-4">
            {package_data.includes.slice(0, 3).map((item, index) => (
              <span
                key={index}
                className="inline-flex items-center text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
              >
                <svg className="w-3 h-3 mr-1 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {item}
              </span>
            ))}
            {package_data.includes.length > 3 && (
              <span className="inline-flex items-center text-xs text-gray-500 px-2 py-1">
                +{package_data.includes.length - 3}개
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="text-sm text-gray-400 line-through">
                {package_data.price.toLocaleString()}원
              </div>
              <div className="text-2xl font-bold text-primary-600">
                {package_data.discountPrice.toLocaleString()}
                <span className="text-base font-normal text-gray-600">원</span>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {package_data.departureDate && (
                <div>출발: {new Date(package_data.departureDate).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })}</div>
              )}
            </div>
          </div>

          {/* Button */}
          <Button
            variant="primary"
            size="md"
            fullWidth
            onClick={handleClick}
          >
            자세히 보기
          </Button>
        </div>
      </div>
    </Card>
  );
}
