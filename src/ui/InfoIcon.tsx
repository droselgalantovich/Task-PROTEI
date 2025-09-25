interface InfoIconProps {
  className?: string;
  size?: "xs";
}

export const InfoIcon = ({ className = "", size = "xs" }: InfoIconProps) => {
  const sizeClasses = {
    xs: "w-5 h-5 text-xs",
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center border-2 border-white ${className}`}
    >
      <span className="text-white font-bold">i</span>
    </div>
  );
};
