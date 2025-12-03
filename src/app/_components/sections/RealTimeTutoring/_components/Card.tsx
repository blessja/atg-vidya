import Image, { StaticImageData } from "next/image";
import React from "react";

interface CardType {
  id: number;
  image: StaticImageData;
  lists: string[];
}
interface PropType {
  card: CardType;
}
const tickIcon = (
 <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 25 25"
  className="max-w-6 max-h-6 min-h-6 min-w-6 flex-shrink-0"
  fill="none"
>
  <path
    opacity="0.4"
    d="M1.75056 12.7734C1.75056 18.7105 6.5635 23.5234 12.5006 23.5234C18.4377 23.5234 23.2506 18.7105 23.2506 12.7734C23.2506 6.83638 18.4377 2.02344 12.5006 2.02344C6.5635 2.02344 1.75056 6.83638 1.75056 12.7734Z"
    fill="#1248B2"
  />
  <path
    d="M17.3769 8.79333C17.6419 9.27788 17.4639 9.88552 16.9794 10.1505C15.608 10.9004 14.3202 12.4704 13.3368 13.9761C12.8575 14.7101 12.4729 15.3936 12.2084 15.8933C12.0764 16.1426 11.975 16.345 11.9073 16.4834L11.809 16.6888C11.6545 17.0265 11.3255 17.2511 10.9547 17.2716C10.5838 17.292 10.2321 17.1052 10.0414 16.7864C9.7307 16.2669 9.23697 15.7927 8.77941 15.431C8.55708 15.2552 8.35696 15.1166 8.21415 15.0231L8.00386 14.8916C7.52437 14.6178 7.35741 14.0073 7.63096 13.5277C7.90457 13.0479 8.51529 12.8808 8.99503 13.1544L9.31007 13.3501C9.49226 13.4694 9.74214 13.6426 10.0198 13.8621C10.232 14.0299 10.4693 14.2316 10.7088 14.464C10.9656 14.0026 11.2866 13.4579 11.6623 12.8825C12.679 11.3258 14.1911 9.39581 16.0198 8.39577C16.5043 8.13077 17.1119 8.30877 17.3769 8.79333Z"
    fill="#1248B2"
  />
</svg>

);
const Card = ({ card }: PropType) => {
  return (
    <div className="w-full flex flex-col gap-6 md:w-[49%]">
      <div className={`relative w-full h-[320px] md:h-[85vh] ${card.id === 1 ? 'bg-[#FDEFC0] rounded-[16px]' : ''}`}>
        {card.id === 1 ? (
          <div className="absolute inset-0 overflow-hidden">
            <div className="relative w-full h-full">
              <div className="absolute top-0 left-0 w-full h-[100%]">
                <Image
                  src={card.image}
                  alt="card-img"
                  quality={100}
                  fill
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'top',
                  }}
                  className="rounded-t-[16px]"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0">
            <Image
              src={card.image}
              alt="card-img"
              quality={100}
              fill
              className="rounded-[16px] object-cover"
            />
          </div>
        )}
      </div>
      {/* lists */}
      <div className="flex flex-col gap-6 w-full px-page-padding-x md:px-0">
        {card.lists.map((list, idx) => (
          <div className="flex gap-4 items-start w-full" key={idx}>
            {tickIcon}
            <p className="font-helvetica text-[#3d4c5e] text-[16px] font-light">
              {list}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
