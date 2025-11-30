'use client';

import { useState } from 'react';
import Input from '@/components/Input';
import Button from '@/components/Button';

interface FormData {
  name: string;
  phone: string;
  email: string;
  destination: string;
  departureDate: string;
  travelers: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  destination?: string;
  departureDate?: string;
  travelers?: string;
}

export default function BookingFormSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    destination: '',
    departureDate: '',
    travelers: '1',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // 이름 검증
    if (!formData.name.trim()) {
      newErrors.name = '이름을 입력해주세요.';
    }

    // 전화번호 검증
    const phoneRegex = /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = '연락처를 입력해주세요.';
    } else if (!phoneRegex.test(formData.phone.replace(/-/g, ''))) {
      newErrors.phone = '올바른 전화번호 형식이 아닙니다.';
    }

    // 이메일 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = '이메일을 입력해주세요.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = '올바른 이메일 형식이 아닙니다.';
    }

    // 여행지 검증
    if (!formData.destination) {
      newErrors.destination = '여행지를 선택해주세요.';
    }

    // 출발일 검증
    if (!formData.departureDate) {
      newErrors.departureDate = '출발 희망일을 선택해주세요.';
    }

    // 인원 검증
    if (!formData.travelers || parseInt(formData.travelers) < 1) {
      newErrors.travelers = '인원을 선택해주세요.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // 실제로는 API 호출
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitSuccess(true);

    // 폼 초기화
    setFormData({
      name: '',
      phone: '',
      email: '',
      destination: '',
      departureDate: '',
      travelers: '1',
      message: '',
    });

    // 3초 후 성공 메시지 제거
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // 에러 메시지 제거
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              여행 상담 신청
            </h2>
            <p className="text-lg text-gray-600">
              여행 계획을 알려주시면 맞춤 상담을 도와드립니다
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <div className="space-y-6">
              {/* 이름 */}
              <Input
                label="이름"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                required
                fullWidth
                placeholder="홍길동"
              />

              {/* 연락처 */}
              <Input
                label="연락처"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                required
                fullWidth
                placeholder="010-1234-5678"
              />

              {/* 이메일 */}
              <Input
                label="이메일"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                required
                fullWidth
                placeholder="example@email.com"
              />

              {/* 여행지 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  희망 여행지
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <select
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors outline-none ${
                    errors.destination
                      ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200'
                      : 'border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200'
                  }`}
                  required
                >
                  <option value="">여행지를 선택해주세요</option>
                  <option value="southeast-asia">동남아시아</option>
                  <option value="japan">일본</option>
                  <option value="europe">유럽</option>
                  <option value="americas">미주</option>
                  <option value="oceania">오세아니아</option>
                  <option value="domestic">국내</option>
                  <option value="other">기타</option>
                </select>
                {errors.destination && (
                  <p className="mt-1 text-sm text-red-600">{errors.destination}</p>
                )}
              </div>

              {/* 출발 희망일 & 인원 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="출발 희망일"
                  name="departureDate"
                  type="date"
                  value={formData.departureDate}
                  onChange={handleChange}
                  error={errors.departureDate}
                  required
                  fullWidth
                  min={new Date().toISOString().split('T')[0]}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    인원
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
                    required
                  >
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num}>
                        {num}명
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 추가 요청사항 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  추가 요청사항
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none resize-none"
                  placeholder="여행 스타일, 예산, 특별 요청사항 등을 자유롭게 작성해주세요."
                />
              </div>

              {/* 개인정보 동의 */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">개인정보 수집 및 이용 동의</span>
                  <br />
                  여행 상담을 위해 입력하신 정보는 상담 목적으로만 사용되며, 상담 완료 후 안전하게 파기됩니다.
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isSubmitting}
              >
                상담 신청하기
              </Button>

              {/* Success Message */}
              {submitSuccess && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3 animate-fade-in">
                  <svg
                    className="w-6 h-6 text-green-600 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <p className="font-semibold text-green-900">신청이 완료되었습니다!</p>
                    <p className="text-sm text-green-700">
                      담당자가 24시간 내에 연락드리겠습니다.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
