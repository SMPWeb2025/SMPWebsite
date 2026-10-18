import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from "react-i18next";

const BranchChange = () => {
  const { t } = useTranslation("academicsbranchchange");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">
        <Trans i18nKey="updateBeforeLink" t={t} components={{ bold: <b /> }} /> <a className="text-blue-600 hover:underline" style={{padding: '0'}} target="_blank" href="https://youtu.be/F8XGjwg41p0">{t("externalLinkText")}</a><Trans i18nKey="updateAfterLink" t={t} components={{ pageLink: <Link to="/academics/departments" className="text-blue-600 hover:underline" style={{ padding: '0' }} /> }} />
      </p>
    </>
  );

  const sidebar = navData["Academics"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Academics" />
  );
}
export default BranchChange;
