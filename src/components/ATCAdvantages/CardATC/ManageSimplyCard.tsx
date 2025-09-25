import { TextContentCard } from "../../../ui/textContentCard";

export const ManageSimplyCard = () => {
  return (
    <div className="flex flex-col gap-2.5 pl-2 w-80">
      <p className="text-2xl text-white w-25 mb-1">УПРАВЛЯЕМ ПРОСТО</p>
      <TextContentCard text="Единая система управления" width="w-60" />
      <TextContentCard
        text="Автоматическая настройка абонентского оборудования"
        width="w-60"
      />
      <TextContentCard
        text="Учёт и управление материальными активами"
        width="w-70"
      />
      <TextContentCard text="Веб-консоль управления" />
    </div>
  );
};
