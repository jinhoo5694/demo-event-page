'use client';

import { useState, useEffect } from 'react';
import { useCountdown } from '@/hooks/useCountdown';
import Button from '@/components/Button';

interface HeroSectionProps {
  eventEndDate?: Date;
  onCTAClick?: () => void;
}

export default function HeroSection({
  eventEndDate = new Date('2025-12-31T23:59:59'),
  onCTAClick
}: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);
  const timeLeft = useCountdown(eventEndDate);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToPackages = () => {
    if (onCTAClick) {
      onCTAClick();
    } else {
      const packagesSection = document.getElementById('packages');
      packagesSection?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-white/20 backdrop-blur-sm rounded-lg p-4 md:p-6 min-w-[70px] md:min-w-[100px]">
      <div className="text-3xl md:text-5xl font-bold text-white tabular-nums">
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-xs md:text-sm text-white/90 mt-1 font-medium">
        {label}
      </div>
    </div>
  );

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Demo Badge - Fixed Position */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white/95 backdrop-blur-sm px-6 py-2 rounded-full shadow-lg border border-gray-200">
          <span className="text-gray-700 font-semibold text-sm md:text-base">
            🎨 데모 페이지 입니다.
          </span>
        </div>
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAgMTBjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bS0yMCAwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wLTEwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center px-4 animate-fade-in">
        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight animate-slide-up">
          특별한 여행,
          <br />
          <span className="text-secondary-400">지금 시작하세요</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-2xl text-white/90 mb-8 md:mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          20-30대를 위한 특별한 여행 상품 이벤트
          <br className="hidden md:block" />
          최대 <span className="text-secondary-400 font-bold">50% 할인</span>
        </p>

        {/* Countdown Timer */}
        {mounted ? (
          !timeLeft.isExpired ? (
            <div className="mb-8 md:mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-white/80 text-sm md:text-base mb-4 font-medium">
                이벤트 종료까지
              </p>
              <div className="flex justify-center gap-2 md:gap-4">
                <TimeUnit value={timeLeft.days} label="일" />
                <TimeUnit value={timeLeft.hours} label="시간" />
                <TimeUnit value={timeLeft.minutes} label="분" />
                <TimeUnit value={timeLeft.seconds} label="초" />
              </div>
            </div>
          ) : (
            <div className="mb-8 md:mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <p className="text-white text-xl md:text-2xl font-bold">
                이벤트가 종료되었습니다
              </p>
            </div>
          )
        ) : (
          <div className="mb-8 md:mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex justify-center gap-2 md:gap-4">
              <TimeUnit value={0} label="일" />
              <TimeUnit value={0} label="시간" />
              <TimeUnit value={0} label="분" />
              <TimeUnit value={0} label="초" />
            </div>
          </div>
        )}

        {/* CTA Button */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Button
            variant="secondary"
            size="lg"
            onClick={scrollToPackages}
            className="shadow-2xl hover:shadow-secondary-500/50 px-8 md:px-12"
          >
            여행 상품 보러가기
          </Button>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-12 md:mt-16 animate-bounce">
          <div className="flex flex-col items-center gap-2 cursor-pointer" onClick={scrollToPackages}>
            <span className="text-white/70 text-sm font-medium hidden md:block">
              Scroll Down
            </span>
            <svg
              className="w-6 h-6 text-white/70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
