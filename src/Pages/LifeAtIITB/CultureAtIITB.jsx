import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { Trans, useTranslation } from "react-i18next";

// Lingo words and pronunciations stay in Roman script in every language.
// Only the part of speech (shared labels) and the definition are translated.
const lingo = [
  { id: "arbit", word: "Arbit", pron: "/ar-bit/", pos: "adj" },
  { id: "bandi", word: "Bandi", pron: "/bun-dee/", pos: "noun" },
  { id: "chamka", word: "Chamka", pron: "/chum-ka/", pos: "verb" },
  { id: "craxxxx", word: "Craxxxx", pron: "/craks-ks-ks-ks-ks-ks/", pos: "verb" },
  { id: "dac", word: "DAC", pron: "/dack/", pos: "noun" },
  { id: "dadda", word: "Dadda", pron: "/dudd-AA/", pos: "noun" },
  { id: "ditch", word: "Ditch", pron: "/d-ich/", pos: "excl" },
  { id: "dosa", word: "DoSA", pron: "/dosa/", pos: "noun" },
  { id: "enthu", word: "enthu", pron: "/enthu/", pos: "verb" },
  { id: "farra", word: "Farra", pron: "/fu’r-rah/", pos: "noun" },
  { id: "fight", word: "Fight", pron: "/fite/", pos: "verbNoun" },
  { id: "freshie", word: "Freshie", pron: "/fresh-ee/", pos: "noun" },
  { id: "funda", word: "Funda(e)", pron: "/fund-aa OR fund-ay/", pos: "noun" },
  { id: "god", word: "God", pron: "/gawd/", pos: "adj" },
  { id: "infi", word: "Infi", pron: "/in-fee/", pos: "adj" },
  { id: "insti", word: "insti", pron: "/in-stee/", pos: "noun" },
  { id: "junta", word: "junta", pron: "/jun-taa/", pos: "noun" },
  { id: "kat", word: "Kat", pron: "/cut/", pos: "verb" },
  { id: "lukkha", word: "Lukkha", pron: "/look-kha/", pos: "verb" },
  { id: "macha", word: "Macha", pron: "/Much-AA/", pos: "excl" },
  { id: "matka", word: "Matka", pron: "/mutt-kaa/", pos: "noun" },
  { id: "max", word: "Max", pron: "/maex/", pos: "adjSuffix" },
  { id: "mug", word: "mug", pron: "/mug/", pos: "verb" },
  { id: "nightout", word: "nightout", pron: "/nie-tout/", pos: "noun" },
  { id: "paf", word: "PAF", pron: "/pahf/", pos: "noun" },
  { id: "pain", word: "Pain", pron: "/payn/", pos: "noun" },
  { id: "polt", word: "Polt", pron: "/polt/", pos: "noun" },
  { id: "rg", word: "RG", pron: "/ar-jee/", pos: "noun" },
  { id: "sac", word: "SAC", pron: "/sack/", pos: "noun" },
  { id: "scope", word: "Scope", pron: "/sko-p/", pos: "excl" },
  { id: "sophie", word: "Sophie", pron: "/so-fee/", pos: "noun" },
  { id: "sorryRahega", word: "Sorry rahega", pron: null, pos: null },
  { id: "valfi", word: "Valfi", pron: "/val-fee/", pos: "noun" },
  { id: "yp", word: "YP", pron: "/why-pee/", pos: "noun" },
];

const linkProps = { className: "text-blue-600 hover:underline", style: { padding: "0" }, target: "_blank", rel: "noreferrer" };

const CultureAtIITB = () => {
  const { t } = useTranslation("cultureatiitb");
  const content = (
    <>
      <h1 className="text-4xl font-bold mb-5">{t("title")}</h1>
      <h2 className="text-xl font-bold mb-2">{t("allocation.heading")}</h2>
      <p className="mb-4">{t("allocation.intro")}</p>
      <p className="mb-4">
        {t("allocation.boys")} <br/>
        {t("allocation.girls")}
      </p>
      <ul className="list-disc ml-6 mb-4">
        <li>{t("allocation.structure")}</li>
      </ul>
      <p className="mb-4">{t("allocation.roomTime")}</p>
      <h2 className="text-xl font-bold mb-2">{t("amenities.heading")}</h2>
      <p className="mb-4">{t("amenities.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("roomChange.heading")}</h2>
      <p className="mb-4">{t("roomChange.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("visitors.heading")}</h2>
      <p className="mb-4">{t("visitors.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("activities.heading")}</h2>
      <p className="mb-4">{t("activities.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("council.heading")}</h2>
      <p className="mb-4">{t("council.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("spirit.heading")}</h2>
      <p className="mb-4">{t("spirit.body")}</p>

      {/* Lingo! */}
      <h1 className="text-4xl font-bold mb-5">{t("lingo.title")}</h1>
      {lingo.map(({ id, word, pron, pos }) => (
        <p className="mb-1" key={id}>
          <b>{word}</b>
          {pron && <> - {pron}</>}
          {pos && <> - {t(`lingo.pos.${pos}`)}</>}
          {" - "}
          {t(`lingo.entries.${id}.def`)}
        </p>
      ))}
      <p className="mb-4"></p>

      <h1 className="text-4xl font-bold mb-5">{t("internet.title")}</h1>
      <p className="mb-4">
        <b>{t("internet.quote")}</b>
      </p>
      <p className="mb-4">{t("internet.intro")}</p>
      <h2 className="text-xl font-bold mb-2">{t("internet.wifi.heading")}</h2>
      <p className="mb-4">
        {t("internet.wifi.p1")}
        <br/>
        {t("internet.wifi.p2")}
        <br/>
        {t("internet.wifi.p3")}
        <br/>
        {t("internet.wifi.p4")}
        <br/><br/>
        {t("internet.wifi.configLead")} <br/>
        <a {...linkProps} href="https://www.cc.iitb.ac.in/#v-pills-howto-wireless">https://www.cc.iitb.ac.in/#v-pills-howto-wireless</a> <br/>
        {t("internet.wifi.configPath")}
      </p>
      <h2 className="text-xl font-bold mb-2">{t("internet.lan.heading")}</h2>
      <p className="mb-4">
        <Trans
          i18nKey="internet.lan.connect"
          t={t}
          components={{
            internet: <a {...linkProps} href="https://internet.iitb.ac.in">https://internet.iitb.ac.in</a>,
          }}
        />
        <br/>
        <Trans
          i18nKey="internet.lan.more"
          t={t}
          components={{
            cc: <a {...linkProps} href="https://www.cc.iitb.ac.in/">https://www.cc.iitb.ac.in/</a>,
          }}
        />
      </p>

      <h2 className="text-xl font-bold mb-2">{t("internet.other.heading")}</h2>
      <p className="mb-4">{t("internet.other.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("internet.osl.heading")}</h2>
      <p className="mb-4">{t("internet.osl.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("internet.deptLabs.heading")}</h2>
      <p className="mb-4">{t("internet.deptLabs.body")}</p>
      <h2 className="text-xl font-bold mb-2">{t("internet.library.heading")}</h2>
      <p className="mb-4">{t("internet.library.body")}</p>
    </>
  );

  const sidebar = navData["Life at IITB"];

  return (
    <Page content={content} sidebar={sidebar} sideHeading="Life at IITB" />
  );
};

export default CultureAtIITB;