import { TextContentCard } from "../../../ui/textContentCard";

export const EfficientWorkCard = () => {
  return (
    <div className="flex flex-col gap-2.5 pl-2">
      <p className="text-2xl text-white w-44 mb-1">
        ЭФФЕКТИВНО И КОМФОРТНО РАБОТАЕМ
      </p>
      <TextContentCard text="Видеоконференцсвязь" />
      <TextContentCard text="Корпоративный мессенджер" width="w-60" />
      <TextContentCard text="Аудиоконференции" />
      <TextContentCard text="Ядро IP-АТС" />
    </div>
  );
};
