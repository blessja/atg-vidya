import React from 'react'
interface TypographyProps {
  as?: keyof React.JSX.IntrinsicElements;
  variant?: "heading" |"headingVarient"| "subheading" | "regular" | "regularVariant" | "caption" | "small" | "smallBold" | 'xs' | 'lg';
  responsive?: boolean;
  children: React.ReactNode;
  className?: string;
}

const Typography = ({
  as: Tag = "p",
  variant = "regular",
  responsive = false,
  className = "",
  children,
}: TypographyProps) => {
  const variants = {
    heading: responsive
      ? "text-font-fluid-xl font-bold"
      : "text-2xl font-bold md:text-[56px] 2xl:text-[72px]",
    headingVarient: responsive
      ? "text-font-fluid-lg font-bold"
      : "text-3xl font-bold lg:text-[40px] xl:text-[44px]",
    subheading: "text-[20px] font-semibold lg:text-[32px]",
    regular: "text-[16px] lg:text-[20px] 2xl:text-[22px]",
    regularVariant: "text-[14px] md:text-[16px] 2xl:text-[18px]",
    small: "text-sm",
    smallBold: "text-sm font-bold",
    xs: "text-xs",
    lg: "text-lg",
    caption: "text-font-sm text-gray-600",
  };

  return (
    <Tag className={`${variants[variant]} ${className}`}>
      {children}
    </Tag>
  );
};

export default Typography;
