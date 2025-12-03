import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface LinkWithIconProps {
  href: string;
  icon: StaticImageData;
  alt?: string;
  label?: string;
  className?: string;
}

const LinkWithIcon = ({
  href,
  icon,
  alt = "icon",
  className = "",
}: LinkWithIconProps) => {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span
        className="w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-150
          active:bg-neutral-200 dark:active:bg-neutral-200"
      >
        <Image src={icon} alt={alt}  />
      </span>
    </Link>
  );
};

export default LinkWithIcon;
