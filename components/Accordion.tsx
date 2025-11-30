'use client';

import { useState, useRef, useEffect } from 'react';

interface AccordionProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export default function Accordion({ question, answer, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  const toggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white hover:border-primary-300 transition-colors">
      {/* Question */}
      <button
        onClick={toggle}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-gray-900 text-base md:text-lg pr-4">
          {question}
        </span>

        {/* Icon */}
        <svg
          className={`w-5 h-5 text-primary-600 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Answer */}
      <div
        ref={contentRef}
        style={{ height: `${height}px` }}
        className="transition-all duration-300 ease-in-out overflow-hidden"
      >
        <div className="px-6 pb-5 pt-2">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
