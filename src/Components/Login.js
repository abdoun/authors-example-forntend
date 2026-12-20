import React, { useState, useEffect, useRef } from 'react';
import {Form, Button, Alert} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { clearSharedToken } from './sharedToken';
import { AUTH_API_URL } from '../config';
import { useLanguage } from '../i18n/LanguageContext';

async function loginUser(credentials) {
  const response = await fetch(`${AUTH_API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || data.errors?.[0]?.msg || '');
  }

  return data.token ?? null;
}


const Login = ({setToken}) => {
  const navigate = useNavigate();
  const redirectTimer = useRef(null);
  const { t } = useLanguage();
  let [email, setEmail] = useState();
  let [password, setPassword] = useState();
  let [error, setError] = useState(null);
  let [success, setSuccess] = useState(false);
  let [loggedOut, setLoggedOut] = useState(false);

  // Visiting /login while signed in logs out, but a fresh login must not be
  // cleared by this check on the following re-render.
  useEffect(() => {
    if (localStorage.getItem('token') !== null) {
      localStorage.removeItem('token');
      clearSharedToken();
      setLoggedOut(true);
      window.location.replace('/');
    }
  }, []);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    try {
      const token = await loginUser({
        email,
        password
      });
      if (!token) {
        throw new Error(t('login.noToken'));
      }
      setToken(token);
      setSuccess(true);
      redirectTimer.current = setTimeout(() => navigate('/authors'), 1500);
    } catch (err) {
      setError(err.message || t('login.failed'));
    }
  };

  if (loggedOut) {
    return <Alert variant='success'>{t('login.logout')}</Alert>
  }
  return (
  <>
    {error && (
      <Alert variant='danger' className="login-error">
        <Alert.Heading className="h6 mb-1">{t('login.errorHeading')}</Alert.Heading>
        <p className="mb-0">{error}</p>
      </Alert>
    )}
    {success && (
      <Alert variant='success' className="login-success">
        <Alert.Heading className="h6 mb-1">{t('login.successHeading')}</Alert.Heading>
        <p className="mb-1">{t('login.successText')}</p>
        <p className="mb-0 small">
          <a href="/authors">{t('login.goAuthors')}</a>
          {' · '}
          <a href="/">{t('login.goHome')}</a>
        </p>
      </Alert>
    )}
    {!success && <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>{t('login.emailLabel')}</Form.Label>
          <Form.Control type="email" placeholder={t('login.emailPlaceholder')} onChange={e => setEmail(e.target.value)} required />
          <Form.Text className="text-muted">
            {t('login.emailHelp')}
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>{t('login.passwordLabel')}</Form.Label>
          <Form.Control type="password" placeholder={t('login.passwordPlaceholder')} onChange={e => setPassword(e.target.value)} required />
        </Form.Group>

        <Button variant="primary" type="submit">
          {t('login.submit')}
        </Button>
      </Form>}
  </>
  );
};
Login.propTypes = {
    setToken: PropTypes.func.isRequired
  };

export default Login;
