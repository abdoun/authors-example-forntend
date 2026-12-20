import * as React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const Home = () => {
    const { t } = useLanguage();

    return (
        <>
            <div className="home-content">
                <h1>{t('home.title')}</h1>
                <p>{t('home.welcome')}</p>
                <hr />
                <p><strong>{t('home.overviewTitle')}:</strong></p>
                <p>{t('home.overview1')}</p>
                <p>{t('home.overview2')}</p>
                <p>{t('home.overview3')}</p>
                <p><strong>{t('home.featuresTitle')}:</strong></p>
                <p>{t('home.feature1')}</p>
                <p>{t('home.feature2')}</p>
                <p>{t('home.feature3')}</p>
                <p><strong>{t('home.techTitle')}:</strong></p>
                <p>{t('home.tech')}</p>
                <p><strong>{t('home.contactTitle')}:</strong></p>
                <p>
                    {t('home.contact')}{' '}
                    <a href="mailto:info@abdullah-alaswad.link">info@abdullah-alaswad.link</a>
                    {' · '}
                    GitHub:{' '}
                    <a href="https://github.com/abdoun" target="_blank" rel="noopener noreferrer">
                        github.com/abdoun
                    </a>
                </p>
                <p><strong>{t('home.noteTitle')}:</strong> {t('home.note')}</p>
            </div>
        </>
    );
};

export default Home;
