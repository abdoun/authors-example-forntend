import './App.css';
import { useState, useEffect } from 'react';
import {
  Routes,
  Route,
  useNavigate
} from "react-router-dom";
import {Alert, Nav, Container} from 'react-bootstrap';
import Authors from './Components/Authors';
import Home from './Components/Home';
import DemoNotice from './Components/DemoNotice';
import PrivacyPolicy from './Components/PrivacyPolicy';
import ConsentModal from './Components/ConsentModal';
import {
  CONSENT_ACCEPTED,
  CONSENT_DECLINED,
  clearConsent,
  clearLanguagePreference,
  readConsent,
  saveLanguagePreference,
  writeConsent,
} from './Components/consent';
import { USER_AUTH_URL } from './config';
import useToken from './Components/useToken';
import { useLanguage } from './i18n/LanguageContext';

function AccountRedirect({ url }) {
  const { t } = useLanguage();

  useEffect(() => {
    window.location.replace(url);
  }, [url]);

  return (
    <div className="loading-message">
      {t('redirect.message')}{' '}
      <a href={url}>{t('redirect.link')}</a>.
    </div>
  );
}

function App() {
  const navigate = useNavigate();
  const { token, setToken } = useToken();
  const { language, setLanguage, languages, t } = useLanguage();
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [consent, setConsent] = useState(readConsent);
  const [loggedOut, setLoggedOut] = useState(false);
  const accountUrl = `${USER_AUTH_URL}${token ? '/profile' : '/login'}`;

  useEffect(() => {
    if (consent === CONSENT_ACCEPTED) {
      saveLanguagePreference(language);
    }
  }, [language, consent]);

  const handleLogout = () => {
    setToken(null);
    setLoggedOut(true);
    navigate('/');
  };

  const handleAcceptConsent = () => {
    writeConsent(CONSENT_ACCEPTED);
    setConsent(CONSENT_ACCEPTED);
  };

  const handleDeclineConsent = () => {
    writeConsent(CONSENT_DECLINED);
    clearLanguagePreference();
    setConsent(CONSENT_DECLINED);
  };

  const handleOpenPrivacySettings = () => {
    clearConsent();
    clearLanguagePreference();
    setConsent(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="App-brand">Authors example</h1>
        <Nav variant='pills' className="App-nav">
          <Nav.Item>
            <Nav.Link href="/">{t('nav.home')}</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/authors">{t('nav.authors')}</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href={accountUrl}>{t('nav.account')}</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as="button" onClick={() => setShowPrivacy(true)}>{t('nav.privacy')}</Nav.Link>
          </Nav.Item>
          <Nav.Item className="d-flex align-items-center">
            <select
              className="language-select"
              aria-label={t('nav.language')}
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              {languages.map((option) => (
                <option key={option.code} value={option.code}>
                  {option.label}
                </option>
              ))}
            </select>
          </Nav.Item>
          {token && (
            <Nav.Item className="ms-auto">
              <Nav.Link as="button" onClick={handleLogout}>{t('nav.logout')}</Nav.Link>
            </Nav.Item>
          )}
        </Nav>
      </header>
      <Container>
        {loggedOut && (
          <Alert variant="success" dismissible closeLabel={t('common.close')} onClose={() => setLoggedOut(false)}>
            {t('login.logout')}
          </Alert>
        )}
        <DemoNotice onOpenPrivacy={() => setShowPrivacy(true)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/authors"
            element={token ? <Authors /> : <AccountRedirect url={`${USER_AUTH_URL}/login`} />}
          />
          <Route path="/login" element={<AccountRedirect url={accountUrl} />} />
        </Routes>
      </Container>
      <footer className="App-footer">
        <span>{t('footer.demo')}</span>
        <span className="d-flex flex-wrap gap-3 align-items-center">
          <a href={accountUrl}>{t('footer.account')}</a>
          <button type="button" onClick={() => setShowPrivacy(true)}>{t('footer.privacyPolicy')}</button>
          <button type="button" onClick={handleOpenPrivacySettings}>{t('footer.privacySettings')}</button>
          <a
            href="https://abdullah-alaswad.link/impressum"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('footer.imprint')}
          </a>
        </span>
      </footer>
      <PrivacyPolicy show={showPrivacy} onHide={() => setShowPrivacy(false)} />
      <ConsentModal
        show={consent === null}
        onAccept={handleAcceptConsent}
        onDecline={handleDeclineConsent}
        onOpenPrivacy={() => setShowPrivacy(true)}
      />
    </div>
  );
}

export default App;
