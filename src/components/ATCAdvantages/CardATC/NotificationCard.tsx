import { TextContentCard } from "../../../ui/textContentCard";

export const NotificationCard = () => {
  return (
    <div className="flex flex-col gap-2.5 pl-2 w-80">
      <p className="text-2xl text-white w-25 mb-1">ОПЕРАТИВНО ОПОВЕЩАЕМ</p>
      <TextContentCard text="Пульт оперативной связи" />
      <TextContentCard text="Система оповещения" />
      <TextContentCard text="Голосовая почта" />
      <TextContentCard text="Fax2Email" />
    </div>
  );
};
