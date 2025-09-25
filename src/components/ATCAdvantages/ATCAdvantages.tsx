import ImageMainATC from "../../assets/Main1.svg";
import ClickIcon from "../../assets/click.png";
import { CallManagementCard } from "./CardATC/CallManagementCard";
import { EfficientWorkCard } from "./CardATC/EfficientWorkCard";
import { IntegrationAnalysisCard } from "./CardATC/IntegrationAnalysisCard";
import { ManageSimplyCard } from "./CardATC/ManageSimplyCard";
import { NotificationCard } from "./CardATC/NotificationCard";
import { ReliabilitySecurityCard } from "./CardATC/ReliabilitySecurityCard";

export const ATCAdvantages = () => {
  return (
    <div className="relative min-h-screen">
      <img
        src={ImageMainATC}
        alt="Image main ATC"
        className="absolute inset-0 w-6/5 h-full object-cover pointer-events-none"
      />
      <div className="relative grid grid-cols-3 grid-rows-2 gap-15  p-5">
        <ManageSimplyCard />
        <EfficientWorkCard />
        <NotificationCard />
        <IntegrationAnalysisCard />
        <CallManagementCard />
        <ReliabilitySecurityCard />
      </div>
      <div className="relative flex items-center mt-16 justify-end pr-10">
        <div className="cursor-pointer flex items-center justify-between gap-2.5 bg-orange-primary py-3.5 px-7.5 shadow-orange rounded-[3.8rem]">
          <p className=" text-white font-montserrat text-2xl">
            Посмотреть АТС в действии
          </p>
          <img src={ClickIcon} alt="Icon Click" className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
};
