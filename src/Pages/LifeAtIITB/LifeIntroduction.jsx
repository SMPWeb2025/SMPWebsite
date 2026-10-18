import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { useTranslation } from "react-i18next";

const LifeIntroduction = () => {
  const { t } = useTranslation("lifeintroduction");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">
        {t("address.intro")}
      </p>
      <p className="mb-4">
        {t("address.room")} <br/>
        IIT Bombay, Powai<br/>
        Mumbai — 400076<br/>
      </p>
      <p className="mb-4">
        {t("hostelLife.body")}
      </p>
      <p className="mb-4">
        {t("campusLife.body")}
      </p>
      <p className="mb-4">
        {t("closing.body")}
      </p>
      <p className="mb-4">{t("contact.intro")}</p>
      <p className="mb-4">
        <b>
        Aditya Adinath Joshi<br/>
        {t("contact.role")}<br/>
        {t("contact.institute")}<br/>
        <a style={{padding: '0'}} href="mailto:gsecha@iitb.ac.in" className="text-blue-600 underline">gsecha@iitb.ac.in</a><br/>
        </b>
      </p>
      <p className="mb-4">{t("videoIntro")}</p>
      <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
        <iframe
          border="0"
          src="https://www.youtube.com/embed/1jYlB0xrbUw"
          title={t("campusTourTitle")}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ position: 'absolute', top: 0, left: 0, width: '85%', height: '90%', border: '0' }}
        />
      </div>
    </>
  );

  const sidebar = navData["Life at IITB"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Life at IITB" />
  );
}
export default LifeIntroduction;
