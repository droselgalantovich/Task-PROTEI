import { TextContentCard } from "../../../ui/textContentCard";

export const CallManagementCard = () => {
  return (
    <div className="flex flex-col gap-2.5 pl-2 w-80">
      <p className="text-2xl text-white w-25 mb-1">УПРАВЛЯЕМ ВЫЗОВАМИ</p>
      <TextContentCard text="Контакт-центр" hideIcon={true} />
      <TextContentCard text="Многоуровневая система IVR" hideIcon={true} />
    </div>
  );
};
