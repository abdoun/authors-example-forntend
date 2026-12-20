import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import { useLanguage } from '../i18n/LanguageContext';

const DemoNotice = ({ onOpenPrivacy }) => {
  const [show, setShow] = useState(true);
  const { t } = useLanguage();

  if (!show) return null;

  return (
    <div className="demo-notice" role="note">
      <span className="demo-notice__icon" aria-hidden="true">⚠️</span>
      <div className="demo-notice__body">
        <p className="demo-notice__title">{t('demoNotice.title')}</p>
        <p className="demo-notice__text">{t('demoNotice.text')}</p>
        <div className="demo-notice__actions">
          <Button size="sm" variant="outline-dark" onClick={onOpenPrivacy}>
            {t('footer.privacyPolicy')}
          </Button>
          <button
            type="button"
            className="demo-notice__dismiss"
            onClick={() => setShow(false)}
            aria-label={t('demoNotice.dismissAria')}
          >
            {t('demoNotice.dismiss')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoNotice;
