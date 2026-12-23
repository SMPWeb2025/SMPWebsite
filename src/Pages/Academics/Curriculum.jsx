import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { useTranslation } from "react-i18next";

const Content = () => {
  const { t } = useTranslation("academicscurriculum");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">
        {t("overview.body1")}<br/><br/>{t("overview.body2")}<br/><br/>{t("overview.body3")}<br/><br/>{t("overview.body4")}<br/><br/>{t("overview.body5")}<br/><br/>{t("overview.body6")}
      </p>
    </>
  );


  const sidebar = navData["Academics"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Academics" />
  );
}
export default Content;
