import AverageImageATC from "../../assets/ReviewATCAverage.png";
import BigImageATC from "../../assets/ReviewATCBig.png";
import SmallImageATC from "../../assets/ReviewATCSmall.png";
import { ReviewATCCard } from "./ReviewATCCard/ReviewATCCard";

export const ReviewATC = () => {
  return (
    <div className="flex flex-col items-center justify-center px-45 py-10 gap-3">
      <h2 className="font-montserrat text-5xl font-bold w-[90%] text-center">
        Забудьте о разрозненных решениях — внедрите единую платформу для всех
        коммуникаций
      </h2>
      <p className="font-montserrat text-3xl">
        Попробуйте коммуникации будущего с АТС нового поколения
      </p>
      <div className="flex gap-9 mt-8">
        <ReviewATCCard
          image={SmallImageATC}
          text="АТС малой ёмкости (до 1 000 абонентов)"
          imageAlt="АТС малой ёмкости"
        />
        <ReviewATCCard
          image={AverageImageATC}
          text="АТС средней ёмкости (до 10 000 абонентов)"
          imageAlt="АТС средней ёмкости"
        />
        <ReviewATCCard
          image={BigImageATC}
          text="АТС большой ёмкости (от 10 000 абонентов)"
          imageAlt="АТС большой ёмкости"
        />
      </div>
    </div>
  );
};
