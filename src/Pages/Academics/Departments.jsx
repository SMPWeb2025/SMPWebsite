import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import Aero from "./icons/Aero.svg";
import Chemical from "./icons/Chemical.svg";
import Chemistry from "./icons/Chemistry.svg";
import Civil from "./icons/civil.svg";
import CSE from "./icons/CSE.svg";
import Eco from "./icons/Eco.svg";
import Elec from "./icons/Elec.svg";
import Energy from "./icons/Energy.svg";
import Ep from "./icons/Ep.svg";
import Enviro from "./icons/Enviro.svg";
import IDC from "./icons/IDC.svg";
import IEOR from "./icons/IEOR.svg";
import Maths from "./icons/Maths.svg";
import Mech from "./icons/Mech.svg";
import Meta from "./icons/Meta.svg";

// Department names live in the JSON under names.<path>.
const departments = [
  { src: Aero, path: "aerospace" },
  { src: Chemical, path: "chemical" },
  { src: Chemistry, path: "chemistry" },
  { src: Civil, path: "civil" },
  { src: CSE, path: "cse" },
  { src: Eco, path: "economics" },
  { src: Elec, path: "electrical" },
  { src: Energy, path: "energy" },
  { src: Ep, path: "ep" },
  { src: Enviro, path: "environmental" },
  { src: IDC, path: "idc" },
  { src: IEOR, path: "ieor" },
  { src: Maths, path: "maths" },
  { src: Mech, path: "mech" },
  { src: Meta, path: "meta" },
];

const Departments = () => {
  const { t, i18n } = useTranslation("academicsdepartments");
  const showEnglishNote = (i18n.resolvedLanguage || i18n.language) !== "en";

  const deptGrid = (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
      {departments.map((dept) => (
        <Link
          to={`/academics/departments/${dept.path}`}
          key={dept.path}
          className="flex flex-col items-center text-center p-4 rounded-[10px] hover:shadow-lg transition-shadow duration-300 cursor-pointer"
        >
          <img
            src={dept.src}
            alt={t(`names.${dept.path}`)}
            className="w-24 h-24 mb-4 object-contain"
          />
          <p className="font-medium">{t(`names.${dept.path}`)}</p>
        </Link>
      ))}
    </div>
  );

  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">
        <em>{t("subtitle")}</em>
      </p>
      <p className="mb-4">{t("intro")}</p>
      <p className="mb-4">{t("notEndorsed")}</p>
      <p className="mb-4">
        <b>{t("doubts")}</b>
      </p>
      <p className="mb-4">
        <b>{t("appealLabel")}:</b> {t("appeal")}
      </p>
      {showEnglishNote && (
        <p className="mb-4 italic">{t("englishNote")}</p>
      )}
      {deptGrid}
    </>
  );

  const sidebar = navData["Academics"];

  return <Page content={content} sidebar={sidebar} sideHeading="Academics" />;
};

export default Departments;