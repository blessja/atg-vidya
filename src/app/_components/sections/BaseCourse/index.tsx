"use client";
import React from 'react';
import Image from 'next/image';
import baseCourseImg from '@/assets/images/home/baseCourse/base.png';
import Button from '@/components/Button/Button';

const BaseCourse = () => {
  return (
    <section className="w-full bg-[#FEF4D0] text-gray-900">
      <div className="w-[1282px] h-[490px] mx-auto relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-between px-12">
          {/* Left side - Image */}
          <div className="w-1/2 h-full flex items-end">
            <div className="relative w-full h-[400px] overflow-visible">
              <Image
                src={baseCourseImg}
                alt="Base Course Preview"
                width={800}
                height={800}
                className="w-full h-full object-contain"
                priority
                style={{
                  position: 'absolute',
                  top: '60%',
                  left: '50%',
                  transform: 'translate(-50%, -50%) scale(1.2)'
                }}
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="w-1/2 pl-12 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
            Kickstart your tech journey with Vidya
            </h2>
            
            <p className="text-lg text-gray-600">
            Start your learning journey with our Base course - designed to give every student a solid foundation in job-ready tech skills
            </p>
            <div className="pt-6">
              <Button 
                className="mt-6 w-full max-w-[280px] px-10 py-4 text-base font-medium md:w-auto"
                onClick={() => {
                  const userAgent = typeof window !== "undefined" ? navigator.userAgent || navigator.vendor : "";
                  if (/android/i.test(userAgent)) {
                    window.open(process.env.NEXT_PUBLIC_PLAY_STORE_APP, "_blank");
                  } else if (/iPad|iPhone|iPod/.test(userAgent)) {
                    window.open(process.env.NEXT_PUBLIC_APP_STORE_APP, "_blank");
                  } else {
                    // Desktop or unknown
                    // dispatch(openModal());
                  }
                }}
              >
                Start Learning for free
              </Button>
              <p className="text-gray-600 text-sm mt-2">30-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BaseCourse;
