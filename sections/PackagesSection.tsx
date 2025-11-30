'use client';

import { useState, useMemo } from 'react';
import { TravelPackage, FilterState, SortOption, RegionFilter, TypeFilter } from '@/data/types';
import { travelPackages, regionLabels, typeLabels } from '@/data/travelPackages';
import TravelCard from '@/components/TravelCard';

export default function PackagesSection() {
  const [filters, setFilters] = useState<FilterState>({
    region: 'all',
    type: 'all',
    priceRange: [0, 5000000],
  });
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [showCount, setShowCount] = useState(6);

  // 필터링 로직
  const filteredPackages = useMemo(() => {
    return travelPackages.filter((pkg) => {
      // 지역 필터
      if (filters.region !== 'all' && pkg.region !== filters.region) {
        return false;
      }

      // 타입 필터
      if (filters.type !== 'all' && pkg.type !== filters.type) {
        return false;
      }

      // 가격 필터
      if (
        pkg.discountPrice < filters.priceRange[0] ||
        pkg.discountPrice > filters.priceRange[1]
      ) {
        return false;
      }

      return true;
    });
  }, [filters]);

  // 정렬 로직
  const sortedPackages = useMemo(() => {
    const sorted = [...filteredPackages];

    switch (sortBy) {
      case 'popular':
        return sorted.sort((a, b) => {
          if (a.isPopular && !b.isPopular) return -1;
          if (!a.isPopular && b.isPopular) return 1;
          return b.reviews - a.reviews;
        });
      case 'price-low':
        return sorted.sort((a, b) => a.discountPrice - b.discountPrice);
      case 'price-high':
        return sorted.sort((a, b) => b.discountPrice - a.discountPrice);
      case 'latest':
        return sorted.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return 0;
        });
      default:
        return sorted;
    }
  }, [filteredPackages, sortBy]);

  const displayedPackages = sortedPackages.slice(0, showCount);
  const hasMore = showCount < sortedPackages.length;

  const handleViewDetails = (id: string) => {
    console.log('View details for package:', id);
    // 실제로는 모달을 열거나 상세 페이지로 이동
  };

  const handleLoadMore = () => {
    setShowCount((prev) => prev + 6);
  };

  return (
    <section id="packages" className="py-16 md:py-24 bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            특가 여행 상품
          </h2>
          <p className="text-lg text-gray-600">
            20-30대를 위한 특별한 여행 상품을 만나보세요
          </p>
        </div>

        {/* Filters & Sort */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Region Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                지역
              </label>
              <select
                value={filters.region}
                onChange={(e) =>
                  setFilters({ ...filters, region: e.target.value as RegionFilter })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                {Object.entries(regionLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                여행 타입
              </label>
              <select
                value={filters.type}
                onChange={(e) =>
                  setFilters({ ...filters, type: e.target.value as TypeFilter })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                {Object.entries(typeLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                정렬
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="popular">인기순</option>
                <option value="price-low">가격 낮은순</option>
                <option value="price-high">가격 높은순</option>
                <option value="latest">최신순</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            총 <span className="font-semibold text-primary-600">{sortedPackages.length}</span>개의 상품
          </div>
        </div>

        {/* Package Grid */}
        {displayedPackages.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {displayedPackages.map((pkg) => (
                <TravelCard
                  key={pkg.id}
                  package_data={pkg}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="text-center mt-12">
                <button
                  onClick={handleLoadMore}
                  className="px-8 py-3 bg-white border-2 border-primary-500 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
                >
                  더 많은 상품 보기 ({sortedPackages.length - showCount}개 남음)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-gray-600">선택한 조건에 맞는 상품이 없습니다.</p>
          </div>
        )}
      </div>
    </section>
  );
}
