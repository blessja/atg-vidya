import React from 'react';
import Image from 'next/image';
import personalizedImg from '@/assets/images/home/Personalised/personalised.png';

const PersonalizedLearning = () => {
  return (
    <section className="relative w-full py-12 overflow-visible">
      <div className="w-[1282px] h-[490px] mx-auto bg-[#FEF4D0] rounded-3xl p-12 relative overflow-visible">
        <div className="absolute inset-0 overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Text Content */}
            <div className="absolute left-12 top-1/2 transform -translate-y-1/2 w-[45%]">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to start learning smarter?
              
              </h2>
              <p className="text-lg text-gray-600 mb-8">
              Accelerate your path by learning faster, smarter, and getting the personalized learning experience designed your way - all at 50% off.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300">
                Start Learning
              </button>
            </div>

            {/* Image Container */}
            <div className="absolute right-40 top-[70%] transform -translate-y-1/2">
              <div 
                className="relative"
                style={{
                  width: '296px',
                  height: '630px',
                  transform: 'rotate(20.9deg)',
                  transformOrigin: 'center',
                  margin: '150px 0 0 0',
                  opacity: 1
                }}
              >
                <Image
                  src={personalizedImg}
                  alt="Personalized Learning"
                  style={{
                    objectFit: 'contain',
                  }}
                  quality={100}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedLearning;
