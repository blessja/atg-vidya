"use client";
import Image from "next/image";
import Typography from "@/components/Typography/Typography";

// REPLACE the filename below with your composite image
import collage from "@/assets/images/business/ai-teaching/Avatars 1.png";

const Testimonials = () => {
	return (
		<section className="relative flex w-full items-center justify-center py-16 sm:py-20 md:py-24">
			<div className="px-page-padding-x w-full max-w-[2500px]">
				<div className="relative w-full rounded-[28px]   px-6 sm:px-8 md:px-12 lg:px-16 py-10 md:py-14 lg:py-16">
					{/* Collage image */}
					<div className="relative mx-auto w-full max-w-[1280px]">
						<Image
							src={collage}
							alt="AI avatars collage"
							priority
							sizes="(max-width: 640px) 100vw, (max-width: 1536px) 90vw, 1280px"
							className="w-full h-auto select-none pointer-events-none"
						/>
					</div>

					{/* Content below image */}
					<div className="mt-10 md:mt-12 lg:mt-14 flex w-full flex-col items-center text-center">
						<div className="flex items-center justify-center px-8">
                  <div className="bg-[#FEF3C7] rounded-full px-6 py-3 whitespace-nowrap">
                    <Typography
                      as="span"
                      variant="regularVariant"
                      className=" font-medium"
                    >
                      AI-Powered Avatars
                    </Typography>
                  </div>
                </div>

						<Typography as="h2" variant="heading" className="mt-6 leading-tight text-[#2D3748]">
							Your <span className="text-primary">AI</span> teaching assistants
						</Typography>

						<Typography as="p" variant="regularVariant" className="mt-4 text-[#4A5568]">
							Available anytime, in any Language, for every Learner.
						</Typography>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Testimonials;

