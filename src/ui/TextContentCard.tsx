import { InfoIcon } from "./InfoIcon";

type TextCardProps = {
  text: string;
  width?: string;
  hideIcon?: boolean;
};

export const TextContentCard = ({
  text,
  width = "max-w-fit",
  hideIcon = false,
}: TextCardProps) => {
  return (
    <div
      className={`inline-flex gap-2 py-2 px-3 items-center justify-start borderPrimary-orange rounded-full ${width}`}
    >
      {!hideIcon && (
        <div className="flex-shrink-0">
          <InfoIcon />
        </div>
      )}
      <p className="text-white font-montserrat text-xs leading-tight">{text}</p>
    </div>
  );
};
