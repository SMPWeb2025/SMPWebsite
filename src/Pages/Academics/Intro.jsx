import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { Trans, useTranslation } from "react-i18next";

const Intro = () => {
  const { t } = useTranslation("academicsintro");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">
        <Trans i18nKey="messageFrom" t={t} components={{ bold: <b /> }} />
      </p>
      <p className="mb-4">
        {t("greeting")}
        <br/>
        {t("welcome")}
        <br/><br/>
        {t("p1")}
        <br/><br/>
        {t("p2")}
        <br/><br/>
        {t("p3")}
        <br/><br/>
        {t("congrats")}
        <br/>
        {t("welcomeBye")}
        <br/><br/>
        {t("closing")}
        <br/><br/>
        <b>To Be of Service | सेवा परमो धर्म: <br/>
        Siddhant Sumit Gupta <br/>
        {t("signature.role")}<br/>
        {t("signature.institute")}<br/>
        {t("signature.address")}<br/></b>
        <b>{t("contact.email")} : </b><a style={{padding: '0'}} href="mailto:gsecaaug@iitb.ac.in" className="text-blue-600 underline">gsecaaug@iitb.ac.in</a>
        <br/>
        <b>{t("contact.website")} : </b><a style={{padding: '0'}} href="https://ugac-iitb.github.io/UGAC-IITB/" target="_blank" rel="noreferrer" className="text-blue-600 underline">ugac-iitb.github.io</a>
        <br/>
        <b>{t("contact.instagram")} : </b><a style={{padding: '0'}} href="https://www.instagram.com/ugac.iitb/" target="_blank" rel="noreferrer" className="text-blue-600 underline">insta/ugac.iitb</a>
        <br/>
      </p>
    </>
  );

  const sidebar = navData["Academics"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Academics" />
  );
}
export default Intro;