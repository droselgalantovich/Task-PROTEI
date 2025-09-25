import { TextContentCard } from "../../../ui/textContentCard";

export const IntegrationAnalysisCard = () => {
  return (
    <div className="flex flex-col gap-2.5 pl-2 w-80">
      <p className="text-2xl text-white w-50 mb-1">
        ИНТЕГРИРУЕМСЯ И АНАЛИЗИРУЕМ
      </p>
      <TextContentCard
        text="Интеграция с информационными системами"
        width="w-68"
      />
      <TextContentCard text="Журналы вызовов" width="w-60" />
      <TextContentCard text="Запись разговоров" />
    </div>
  );
};
