import { TextContentCard } from "../../../ui/textContentCard";

export const ReliabilitySecurityCard = () => {
  return (
    <div className="flex flex-col gap-2.5 pl-2 w-80">
      <p className="text-2xl text-white w-50 mb-1">
        ОБЕСПЕЧИВАЕМ НАДЕЖНОСТЬ И БЕЗОПАСНОСТЬ
      </p>
      <TextContentCard text="Пограничный контроллер сессий" width="w-58" />
      <TextContentCard text="Узел локальной отказоустойчивости" width="w-46" />
      <TextContentCard text="Аутентификация и авторизиция" width="w-41" />
      <TextContentCard text="СОРМ" />
    </div>
  );
};
