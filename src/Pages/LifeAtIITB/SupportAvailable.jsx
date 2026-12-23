import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { useTranslation } from "react-i18next";

const SupportAvailable = () => {
  const { t } = useTranslation("supportavailable");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("genderCell.heading")}</h1>
      <p className="mb-4">
        {t("genderCell.body")}
      </p>
      <p className="mb-4">
        {t("genderCell.moreInfoBefore")} <a className="text-blue-600 hover:underline" style={{padding: '0'}} target="_blank" href="https://www.iitb.ac.in/resources/gendercell">{t("genderCell.linkText")}</a> {t("genderCell.moreInfoAfter")}
      </p>
      <h1 className="text-4xl font-bold mb-5">{t("scstCell.heading")}</h1>
      <p className="mb-4">
        {t("scstCell.bodyBefore")} <a className="text-blue-600 hover:underline" style={{padding: '0'}} target="_blank" href="https://www.scstcell.iitb.ac.in/">{t("scstCell.linkText")}</a> {t("scstCell.bodyAfter")}
      </p>
      <h1 className="text-4xl font-bold mb-5">{t("pwdCell.heading")}</h1>
      <p className="mb-4">
        {t("pwdCell.bodyBefore")} <a className="text-blue-600 hover:underline" style={{padding: '0'}} target="_blank" href="https://pwdcell.iitb.ac.in/">{t("pwdCell.linkText")}</a> {t("pwdCell.bodyAfter")}
      </p>
      <h1 className="text-4xl font-bold mb-5">{t("hospital.heading")}</h1>
      <p className="mb-4">
        {t("hospital.services")}
      </p>
      <p className="mb-4">
        {t("hospital.ambulancePrefix")} 1110 (full: 022 2576 1110).
      </p>
    </>
  );

  const sidebar = navData["Life at IITB"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Life at IITB" />
  );
}
export default SupportAvailable;
