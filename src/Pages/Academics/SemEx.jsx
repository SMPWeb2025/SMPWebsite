import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { useTranslation } from "react-i18next";

const SemEx = () => {
  const { t } = useTranslation("academicssemex");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">{t("introduction.body1")}</p>
      <p className="mb-4">{t("introduction.body2")}</p>
      <p className="mb-4">{t("introduction.body3")}</p>
      <p className="mb-4">{t("introduction.body4")}</p>
      <p className="mb-4">{t("contact.intro")}</p>
      <p className="mb-4">
        <b>
        Parag Ingle<br/>
        {t("contact.role")}<br/>
        IIT Bombay<br/></b>
        {t("contact.emailLabel")} <a style={{padding: '0'}} href="mailto:isecir@iitb.ac.in" className="text-blue-600 underline">isecir@iitb.ac.in</a><br/>
        {t("contact.blogLabel")} <a style={{padding: '0'}} target="_blank" href="https://exchangeblogiitb.wordpress.com" className="text-blue-600 underline">https://exchangeblogiitb.wordpress.com</a><br/>
        
      </p>
      
    </>
  )
  const sidebar = navData["Academics"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Academics" />
  )
}
export default SemEx

