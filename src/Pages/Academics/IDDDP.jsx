import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { useTranslation } from "react-i18next";

const IDDDP = () => {
  const { t } = useTranslation("academicsidddp");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">{t("introduction.body")}</p>
      <p className="mb-4">{t("programme.body")}</p>
      <a className="text-blue-600 hover:underline" style={{padding: '0'}} target="_blank" href="https://www.iitb.ac.in/newacadhome/GuidelinesDDDprg.pdf">https://www.iitb.ac.in/newacadhome/GuidelinesDDDprg.pdf</a><br/>
      {/* <a className="text-blue-600 hover:underline" style={{padding: '0'}} target="_blank" href="https://sss-iitb.github.io/idddp/booklet2022.html">https://sss-iitb.github.io/idddp/booklet2022.html</a> <br/> */}
    </>
  )
  const sidebar = navData["Academics"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Academics" />
  )
}
export default IDDDP
