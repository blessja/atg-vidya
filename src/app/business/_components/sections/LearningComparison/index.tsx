"use client";
import Typography from "@/components/Typography/Typography";

const LearningComparison = () => {
  const comparisonData = [
    {
      traditional: "Limited languages, primarily text-based.",
      feature: "Multilingual reach",
      vidya: "Get tailored course content and videos, aligning with goals and learning style.",
    },
    {
      traditional: "Generic, static courses with no personalization.",
      feature: "Dynamic content",
      vidya: "Support multiple languages with natural tone for clear, accessible learning.",
    },
    {
      traditional: "Growth limited by faculty availability and resources.",
      feature: "Limitless Scalability",
      vidya: "AI-driven courses scale across teams without extra faculty effort.",
    },
    {
      traditional: "Learning tied to schedules; limited availability.",
      feature: "On-Demand Access",
      vidya: "Engage with courses anytime, supported by interactive AI avatars.",
    },
  ];

  return (
    <section className="w-full bg-[#FEFEF3] py-16 sm:py-20 md:py-24">
      <div className="px-page-padding-x mx-auto w-full max-w-[1500px]">
        {/* Header */}
        <div className="text-center mb-12">
          <Typography
            as="h2"
            variant="headingVarient"
            className="text-[#1E293B] mb-4"
          >
            Discover how learning gets smarter
          </Typography>
          <Typography
            as="p"
            variant="regular"
            className="text-[#64748B] max-w-[700px] mx-auto"
          >
            Transform your teams with scalable, AI-powered learning that accelerates growth.
          </Typography>
        </div>

        {/* Comparison Table */}
        <div className="w-full">
          {/* Header Row */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-4 mb-8 items-center">
            <div className="text-left">
              <Typography
                as="h3"
                variant="subheading"
                className="text-[#475569]"
              >
                Traditional learning
              </Typography>
            </div>
            <div className="flex items-center justify-center px-8">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="#1E293B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="text-right">
              <Typography
                as="h3"
                variant="subheading"
                className="text-[#1E293B] font-bold"
              >
                Vidya
              </Typography>
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="space-y-0">
            {comparisonData.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr_auto_1fr] gap-4 border-t border-[#E2E8F0] py-8 items-center"
              >
                {/* Traditional Learning Column */}
                <div className="text-left pr-8">
                  <Typography
                    as="p"
                    variant="regularVariant"
                    className="text-[#64748B]"
                  >
                    {item.traditional}
                  </Typography>
                </div>

                {/* Feature Badge */}
                <div className="flex items-center justify-center px-8">
                  <div className="bg-[#FEF3C7] rounded-full px-6 py-3 whitespace-nowrap">
                    <Typography
                      as="span"
                      variant="regularVariant"
                      className="text-[#92400E] font-medium"
                    >
                      {item.feature}
                    </Typography>
                  </div>
                </div>

                {/* Vidya Column */}
                <div className="text-left pl-8">
                  <Typography
                    as="p"
                    variant="regularVariant"
                    className="text-[#1E293B] font-medium"
                  >
                    {item.vidya}
                  </Typography>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningComparison;
