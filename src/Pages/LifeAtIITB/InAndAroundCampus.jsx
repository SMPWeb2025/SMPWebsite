import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { Trans, useTranslation } from "react-i18next";

const InAndAroundCampus = () => {
  const { t } = useTranslation("inandaroundcampus");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <p className="mb-4">
        {t("introduction")}
      </p>
      <h2 className="text-xl font-bold mb-2">{t("books.heading")}</h2>
      <p className="mb-4">
        <Trans i18nKey="books.body" t={t} components={{ bookworld: <>Book World</>, gulmoharbuilding: <>Gulmohar Building</>, popularbookstore: <>Popular Book Store</>, ypgate: <>YP Gate</>, jayambe: <>Jay Ambe</>, maingate: <>Main Gate</> }} />
      </p>
      <h2 className="text-xl font-bold mb-2">{t("dailyNeeds.heading")}</h2>
      <p className="mb-4">
        <Trans i18nKey="dailyNeeds.body" t={t} components={{ xerox: <>Xerox</>, hostelshops: <>Hostel 12/18</>, ypmarket: <>YP market</>, zepto: <>Zepto</>, blinkit: <>Blinkit</>, instamart: <>Instamart</> }} />
      </p>
      <h2 className="text-xl font-bold mb-2">{t("banks.heading")}</h2>
      <p className="mb-4">
        <Trans i18nKey="banks.body" t={t} components={{ iitb: <>IITB</>, canarabank: <>Canara Bank</>, gulmoharbuilding: <>Gulmohar Building</>, sbi: <>SBI</> }} />
      </p>
      <h2 className="text-xl font-bold mb-2">{t("restaurants.heading")}</h2>
      <p className="mb-4">
        <ol className="list-decimal ml-6">
            <li className="mb-2"><Trans i18nKey="restaurants.hostelCanteens" t={t} components={{ bold: <b /> }} /></li>
            <li className="mb-2"><Trans i18nKey="restaurants.withinInstitute" t={t} components={{ bold: <b />, gulmoharrestaurant: <>Gulmohar Restaurant</>, dominospizza: <>Domino's Pizza</>, hostelone: <>Hostel 1</>, kresit: <>KReSIT</>, lhcfoodcourt: <>LHC Food Court</>, cafe: <>Cafe 92</>, ccd: <>CCD</>, esedbuilding: <>ESED building</>, laxmi: <>Laxmi</>, maingate: <>Main Gate</> }} /></li>
            <li className="mb-2"><Trans i18nKey="restaurants.hiranandani" t={t} components={{ bold: <b />, hiranandani: <>Hiranandani</>, kfc: <>KFC</>, subway: <>Subway</>, pizzahut: <>Pizza Hut</>, starbucks: <>Starbucks</>, naturals: <>Naturals</>, baskinrobbins: <>Baskin Robbins</> }} /></li>
        </ol>
      </p>
      <h2 className="text-xl font-bold mb-2">{t("entertainment.heading")}</h2>
      <p className="mb-4">
        <ol className="list-decimal ml-6">
            <li className="mb-2"><Trans i18nKey="entertainment.cinema" t={t} components={{ bold: <b />, pvr: <>PVR</>, mulund: <>Mulund</>, cinepolis: <>Cinepolis</>, bhandup: <>Bhandup</>, inox: <>Inox</>, ghatkopar: <>Ghatkopar</>, carnivalhuma: <>Carnival Huma</>, kanjurmarg: <>Kanjurmarg</> }} /></li>
            <li className="mb-2"><Trans i18nKey="entertainment.sports" t={t} components={{ bold: <b />, wankhedestadium: <>Wankhede Stadium</> }} /></li>
            <li className="mb-2"><Trans i18nKey="entertainment.theatreMusic" t={t} components={{ bold: <b />, prithvitheatre: <>Prithvi Theatre</> }} /></li>
            <li className="mb-2"><Trans i18nKey="entertainment.sightseeing" t={t} components={{ bold: <b />, gatewayofindia: <>Gateway of India</>, marinedrive: <>Marine Drive</>, hajiali: <>Haji Ali</>, elephantacaves: <>Elephanta Caves</> }} /></li>
        </ol>
      </p>
      <h2 className="text-xl font-bold mb-2">{t("transport.heading")}</h2>
      <p className="mb-4">
        <ol className="list-decimal ml-6">
            <li className="mb-2"><Trans i18nKey="transport.cycling" t={t} components={{ bold: <b />, marketgate: <>Market Gate</>, hthree: <>H3</> }} /></li>
            <li className="mb-2"><Trans i18nKey="transport.eshuttle" t={t} components={{ bold: <b />, eshuttle: <>E-Shuttle</>, inr: <>INR 10</> }} /></li>
            <li className="mb-2"><Trans i18nKey="transport.autorickshaws" t={t} components={{ bold: <b /> }} /></li>
            <li className="mb-2"><Trans i18nKey="transport.taxis" t={t} components={{ bold: <b />, uber: <>Uber</>, ola: <>Ola</> }} /></li>
        </ol>
      </p>
    </>
  );

  const sidebar = navData["Life at IITB"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Life at IITB" />
  );
}
export default InAndAroundCampus;
