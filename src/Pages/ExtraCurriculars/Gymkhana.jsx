import Page from "../../Components/BlogPage/Page";
import navData from "../sideNavData.json";
import { useTranslation, Trans } from 'react-i18next';

const Gymkhana = () => {
    // 'gymkhana' namespace loads public/locales/{lng}/gymkhana.json
    const { t } = useTranslation('gymkhana');

    const content = (<>
        <h1 className="text-4xl font-bold mb-5">{t('title')}</h1>
        <p className="mb-4">{t('intro')}</p>

        <h2 className="text-xl font-bold mb-2">{t('introduction.heading')}</h2>
        <p className="mb-4">{t('introduction.body')}</p>

        <h2 className="text-xl font-bold mb-2">{t('facilities.heading')}</h2>
        <p className="mb-4">{t('facilities.body1')}</p>
        <p className="mb-4">
            <div className="grid grid-cols-2">
                {/* t() with { returnObjects: true } pulls the array straight out of the JSON -
                    no need for a separate key per sport */}
                {t('facilities.list', { returnObjects: true }).map((sport) => (
                    <span key={sport} className="border-t-1 border-gray-400 p-1">{sport}</span>
                ))}
            </div>
        </p>
        <p className="mb-4">{t('facilities.body2')}</p>

        <h2 className="text-xl font-bold mb-2">{t('sportsForEveryone.heading')}</h2>
        <p className="mb-4">{t('sportsForEveryone.body1')}</p>
        <p className="mb-4">{t('sportsForEveryone.body2')}</p>
        <p className="mb-4">{t('sportsForEveryone.body3')}</p>

        <h2 className="text-xl font-bold mb-2">{t('aavhan.heading')}</h2>
        <p className="mb-4">{t('aavhan.body1')}</p>
        <p className="mb-4">{t('aavhan.body2')}</p>
        <p className="mb-4">{t('aavhan.body3')}</p>

        <h2 className="text-xl font-bold mb-2">{t('council.heading')}</h2>
        <p className="mb-4">{t('council.body')}</p>

        <h2 className="text-xl font-bold mb-2">{t('championships.heading')}</h2>
        <p className="mb-4">{t('championships.body')}</p>

        <h2 className="text-xl font-bold mb-2">{t('interIIT.heading')}</h2>
        <p className="mb-4">{t('interIIT.body1')}</p>
        <p className="mb-4">{t('interIIT.body2')}</p>
        <p className="mb-4">{t('interIIT.body3')}</p>
        <p className="mb-4">{t('interIIT.body4')}</p>

        <p className="mb-4">
            {t('moreInfo')}{' '}
            <a href="https://gymkhana.iitb.ac.in/sports/" className="text-blue-600 hover:underline p-0! inline" target="_blank" rel="noreferrer">
                https://gymkhana.iitb.ac.in/sports/
            </a>
        </p>
    </>);

    const sidebar = navData["Extra Curriculars"];

    return (
        <Page content={content} sidebar={sidebar} sideHeading="Extra Curriculars" />
    )
};

export default Gymkhana;