import { useTranslation } from "react-i18next";
import "./date.css";

const ROWS = [
  "jeeResults",
  "josaaStart",
  "seatAllotment",
  "hostelCheckin",
  "reporting",
  "orientationReporting",
  "orientationWeek",
  "instructionsBegin",
];

// Renamed from `Date` so it no longer shadows the global Date object.
function ImportantDates() {
  const { t } = useTranslation("importantdates");

  return (
    <div className="datesmp bg-blue-200">
      <div className="dateContainer my-2">
        <div className="col-md-12 dateTitle py-3">
          <h1>{t("title")}</h1>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-content">
                <table className="section-table">
                  <tbody>
                    {ROWS.map((row) => (
                      <tr className="dateItem" key={row}>
                        <td className="dateEvent">{t(`rows.${row}.event`)}</td>
                        <td className="dateDates">{t(`rows.${row}.date`)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <h3 className="pt-4">{t("sources")}</h3>
                <ul className="section-ul-list">
                  <li>
                    <a
                      className="hover-underline text-blue-600"
                      href="https://jeeadv.ac.in/"
                    >
                      {t("jeeLink")}
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover-underline text-blue-600"
                      href="https://acad.iitb.ac.in/sites/default/files/Academic_Calendar_2026-27_FINAL.pdf"
                    >
                      {t("calendarLink")}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImportantDates;