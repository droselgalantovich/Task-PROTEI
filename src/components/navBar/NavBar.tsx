import { useState } from "react";
import { Link } from "react-router-dom";
import Back from "../../assets/Back.png";
import logoProteyUrl from "../../assets/logoProtey.png?url";
import Menu from "../../assets/Menu.png";
import { RegistrationForm } from "../RegistrationForm/RegistrationForm";

export const NavBar = () => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  return (
    <>
      <nav className="bg-deep-blue w-full">
        <div className="w-full flex justify-between items-center px-10 pt-8 pb-10.5 gap-3">
          <div className="flex gap-9">
            <Link to={""}>
              <img
                src={Back}
                alt="Navigation back"
                className="max-w-8 max-h-8"
              />
            </Link>
            <Link to={"/"}>
              <img
                src={Menu}
                alt="navigation menu"
                className="max-w-8 max-h-8"
              />
            </Link>
          </div>
          <div className="text-white text-base font-montserrat flex gap-6.25">
            <Link
              className="px-5 py-2.5 border-solid border rounded-[2rem]"
              to={""}
            >
              ATC малой ёмкости
            </Link>
            <Link
              className="px-5 py-2.5 border-solid border rounded-[2rem]"
              to={""}
            >
              ATC средней ёмкости
            </Link>
            <Link
              className="px-5 py-2.5 border-solid border rounded-[2rem]"
              to={""}
            >
              ATC большой ёмкости
            </Link>
            <Link
              className="px-5 py-2.5 border-solid border rounded-[2rem]"
              to={""}
            >
              VIP-ATC
            </Link>
            <Link
              className="px-5 py-2.5 border-solid border rounded-[2rem]"
              to={""}
            >
              COPM
            </Link>
            <Link
              className="px-5 py-2.5 border-solid border rounded-[2rem] flex gap-2.5 items-center"
              to={"reviewATC"}
            >
              <span className="border-2 flex-shrink-0 border-white rounded-full w-6 h-6 flex items-center justify-center font-bold">
                ?
              </span>
              <p className="font-semibold">Что такое ATC нового поколения?</p>
            </Link>
            <button
              onClick={() => setIsRegistrationOpen(true)}
              className="px-5 py-2.5 bg-white text-deep-blue rounded-[2rem] font-semibold hover:bg-gray-100 transition-colors"
            >
              Регистрация
            </button>
          </div>
          <img
            src={logoProteyUrl}
            alt="Protey Logo"
            className="max-w-38.5 max-h-9.5"
          />
        </div>
      </nav>

      <RegistrationForm
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
    </>
  );
};
