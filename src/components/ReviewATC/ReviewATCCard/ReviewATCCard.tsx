interface ReviewATCCardProps {
  image: string;
  text: string;
  imageAlt?: string;
  className?: string;
}

export const ReviewATCCard = ({
  image,
  text,
  imageAlt = "Card image",
  className = "",
}: ReviewATCCardProps) => {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <img
        src={image}
        alt={imageAlt}
        className="w-full h-auto object-cover rounded-lg mb-4"
      />
      <p className="font-montserrat text-center px-10 py-4.5 border rounded-4xl w-[55%]">
        {text}
      </p>
    </div>
  );
};
