import { Flex, Dialog, Button } from "@radix-ui/themes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullhorn } from "@fortawesome/free-solid-svg-icons";
import { useTranslation, Trans } from "react-i18next";
import "./announcements.css";
import newGif from "../../assets/img/new.gif";

const linkClass = "text-blue-600 hover:underline";

function Announcements() {
  const { t } = useTranslation("announcements");

  return (
    <Flex gap="4" align="start">
      <Dialog.Root>
        <Dialog.Trigger>
          <div className="announcement-pulse">
            <Button variant="classic" size="3" color="amber">
              {t("title")}
              <FontAwesomeIcon icon={faBullhorn} size="xl" />
            </Button>
          </div>
        </Dialog.Trigger>
        <Dialog.Content size="2" maxWidth="500px">
          <Dialog.Title>{t("title")}</Dialog.Title>
          <Dialog.Description asChild>
            <div>
              <div className="news-content">
                <ul>
                  <li style={{ fontSize: "0.75em" }}>
                    <sup>
                      <img src={newGif} alt="" />
                    </sup>{" "}
                    <Trans
                      t={t}
                      i18nKey="items.entrants"
                      components={{
                        entrants: (
                          <a
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                            style={{ padding: 0 }}
                            href="https://acad.iitb.ac.in/information-ug-new-entrants-2026-27"
                          />
                        ),
                      }}
                    />
                  </li>
                  <li style={{ fontSize: "0.75em" }}>
                    <sup>
                      <img src={newGif} alt="" />
                    </sup>{" "}
                    <Trans
                      t={t}
                      i18nKey="items.calendar"
                      components={{
                        calendar: (
                          <a
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                            style={{ padding: 0 }}
                            href="https://acad.iitb.ac.in/sites/default/files/Academic_Calendar_2026-27_FINAL.pdf"
                          />
                        ),
                      }}
                    />
                  </li>
                  <li style={{ fontSize: "0.75em" }}>
                    <sup>
                      <img src={newGif} alt="" />
                    </sup>{" "}
                    <Trans
                      t={t}
                      i18nKey="items.branchChange"
                      components={{
                        bold: <b />,
                        video: (
                          <a
                            className={linkClass}
                            style={{ padding: 0 }}
                            href="https://youtu.be/F8XGjwg41p0"
                          />
                        ),
                        page: (
                          <a
                            className={linkClass}
                            style={{ padding: 0 }}
                            href="/academics/departments"
                          />
                        ),
                      }}
                    />
                  </li>
                  <li style={{ fontSize: "0.75em" }}>
                    {t("items.womenContact")}{" "}
                    <a
                      className={linkClass}
                      href="mailto:jeew.helpdesk@iitb.ac.in"
                    >
                      jeew.helpdesk@iitb.ac.in
                    </a>
                  </li>
                </ul>
              </div>
              <div className="portal">
                <ul>
                  <li>
                    <a target="_blank" href="https://gymkhana.iitb.ac.in/newbee">
                      {t("portal")}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Dialog.Description>
          <Flex gap="3" justify="end">
            <Dialog.Close>
              <Button variant="soft" color="red">
                {t("close")}
              </Button>
            </Dialog.Close>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>
    </Flex>
  );
}

export default Announcements;