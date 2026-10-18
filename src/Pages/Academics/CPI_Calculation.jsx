import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { MathComponent } from 'mathjax-react';
import { useTranslation } from "react-i18next";

const CPI_Calculation = () => {
  const { t } = useTranslation("academicscpicalculation");
  const mathBlock = (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '1.5rem 0', padding: '0 1rem', maxWidth: '100%', overflowX: 'auto' }}>
      <div style={{ minWidth: 0, maxWidth: '100%' }}>
        <MathComponent tex={String.raw`\text{SPI} = \frac{C_1 \times G_1 + C_2 \times G_2 + C_3 \times G_3 + C_4 \times G_4}{C_1 + C_2 + C_3 + C_4}`} display={true} />
      </div>
      <div style={{ minWidth: 0, maxWidth: '100%', marginTop: '1rem' }}>
        <MathComponent tex={String.raw`\text{CPI} = \frac{\text{SPI}_1 \times \text{Credits in semester}_1 + \text{SPI}_2 \times \text{Credits in semester}_2 + \cdots}{\text{Total credits}}`} display={true} />
      </div>
    </div>
  );

  const exampleBlock = (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '1.5rem 0', padding: '0 1rem', maxWidth: '100%', overflowX: 'auto' }}>
      <div style={{ minWidth: 0, maxWidth: '100%', marginTop: '1rem' }}>
        <MathComponent tex={String.raw`\text{SPI} = \frac{6 \times 10 + 6 \times 9 + 8 \times 6 + 6 \times 6}{6 + 6 + 8 + 6} = 7.62`} display={true} />
      </div>
    </div>
  );

  const cpiBlock = (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '1.5rem 0', padding: '0 1rem', maxWidth: '100%', overflowX: 'auto' }}>
      <MathComponent tex={String.raw`\text{CPI} = \frac{7.62 \times 32 + 8.2 \times 36}{32 + 36} = 7.93`} display={true} />
    </div>
  );

  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <h2 className="text-xl font-bold mb-2">{t("calculation.heading")}</h2>
      <p className="mb-4">{t("calculation.formulaIntro")}</p>
      {mathBlock}
      <p className="mb-4">{t("calculation.exampleIntro")}</p>
      {exampleBlock}
      <p className="mb-4">{t("calculation.cpiIntro")}</p>
      {cpiBlock}
      <p className="mb-4">{t("calculation.creditWeightage")}</p>
      <h2 className="text-xl font-bold mb-2">{t("grading.heading")}</h2>
      <p className="mb-4">{t("grading.body")}</p>
      <p className="mb-4">{t("grading.rules")}</p>
    </>
  );

  const sidebar = navData["Academics"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Academics" />
  );
}
export default CPI_Calculation;
