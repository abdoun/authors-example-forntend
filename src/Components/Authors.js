import React, { useState, useEffect } from 'react';
import { Button, Form, Alert } from 'react-bootstrap';
import { authorsEndpoint } from '../config';
import { useLanguage } from '../i18n/LanguageContext';

const emptyAuthor = {
  name: '',
  email: '',
  location: '',
  github: '',
  twitter: '',
  latest_article_published: '',
};

const authorId = (author) => author.id ?? author.user_id;

const Authors = () => {
  const { t } = useLanguage();
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [form, setForm] = useState(emptyAuthor);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const requestHeaders = () => ({
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
  });

  const fetchAuthors = async () => {
    try {
      setLoading(true);
      const response = await fetch(authorsEndpoint(), {
        method: 'GET',
        headers: requestHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setAuthors(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch authors:', err);
      setError(t('authors.loadError'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const showCreateForm = () => {
    setForm(emptyAuthor);
    setEditingId(null);
    setNotice(null);
    setShowForm(true);
  };

  const showEditForm = (author) => {
    setForm({
      name: author.name || '',
      email: author.email || '',
      location: author.location || '',
      github: author.github || '',
      twitter: author.twitter || '',
      latest_article_published: author.latest_article_published || '',
    });
    setEditingId(authorId(author));
    setNotice(null);
    setShowForm(true);
  };

  const errorMessage = async (response, fallback) => {
    try {
      const data = await response.json();
      if (data.errors) {
        return Object.values(data.errors).flat().join(' ');
      }
      return data.error || data.message || fallback;
    } catch {
      return fallback;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setNotice(null);

    try {
      const url = editingId
        ? `${authorsEndpoint()}/${editingId}`
        : authorsEndpoint();

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: requestHeaders(),
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error(
          await errorMessage(
            response,
            t('authors.httpError', { status: response.status })
          )
        );
      }

      setShowForm(false);
      setNotice({
        variant: 'success',
        text: t(editingId ? 'authors.updated' : 'authors.added'),
      });
      await fetchAuthors();
    } catch (err) {
      setNotice({
        variant: 'danger',
        text: t('authors.saveError', { message: err.message }),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (author) => {
    if (!window.confirm(t('authors.deleteConfirm', { name: author.name }))) return;

    setNotice(null);
    try {
      const response = await fetch(`${authorsEndpoint()}/${authorId(author)}`, {
        method: 'DELETE',
        headers: requestHeaders(),
      });

      if (!response.ok) {
        throw new Error(
          await errorMessage(
            response,
            t('authors.httpError', { status: response.status })
          )
        );
      }

      setNotice({ variant: 'success', text: t('authors.deleted') });
      await fetchAuthors();
    } catch (err) {
      setNotice({
        variant: 'danger',
        text: t('authors.deleteError', { message: err.message }),
      });
    }
  };

  if (loading) {
    return <div className="loading-message">{t('authors.loading')}</div>;
  }

  return (
    <div className="authors-container">
      <div className="d-flex justify-content-between align-items-center">
        <h2>{t('authors.allTitle')}</h2>
        <Button variant="primary" onClick={showCreateForm}>{t('authors.add')}</Button>
      </div>

      {notice && (
        <Alert
          className="mt-3"
          variant={notice.variant}
          closeLabel={t('common.close')}
          onClose={() => setNotice(null)}
          dismissible
        >
          {notice.text}
        </Alert>
      )}

      {error && <Alert className="mt-3" variant="danger">{error}</Alert>}

      {showForm && (
        <Form className="mt-3 mb-4" onSubmit={handleSubmit}>
          <h4>{t(editingId ? 'authors.editTitle' : 'authors.newTitle')}</h4>
          <Form.Group className="mb-2" controlId="authorName">
            <Form.Label>{t('authors.name')}</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-2" controlId="authorEmail">
            <Form.Label>{t('authors.email')}</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-2" controlId="authorLocation">
            <Form.Label>{t('authors.location')}</Form.Label>
            <Form.Control
              name="location"
              value={form.location}
              onChange={handleChange}
              pattern="[A-Za-z]+"
              required
            />
          </Form.Group>
          <Form.Group className="mb-2" controlId="authorGithub">
            <Form.Label>{t('authors.github')}</Form.Label>
            <Form.Control
              name="github"
              value={form.github}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-2" controlId="authorTwitter">
            <Form.Label>{t('authors.twitter')}</Form.Label>
            <Form.Control
              name="twitter"
              value={form.twitter}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="authorArticle">
            <Form.Label>{t('authors.latestArticle')}</Form.Label>
            <Form.Control
              name="latest_article_published"
              value={form.latest_article_published}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <div className="d-flex gap-2">
            <Button type="submit" variant="success" disabled={saving}>
              {saving ? t('authors.saving') : t('authors.save')}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowForm(false)}
              disabled={saving}
            >
              {t('authors.cancel')}
            </Button>
          </div>
        </Form>
      )}

      {authors.length > 0 ? (
        <table className="authors-table">
          <thead>
            <tr>
              <th>{t('authors.tableName')}</th>
              <th>{t('authors.tableEmail')}</th>
              <th>{t('authors.tableLocation')}</th>
              <th>{t('authors.tableGithub')}</th>
              <th>{t('authors.tableTwitter')}</th>
              <th>{t('authors.tableLatest')}</th>
              <th>{t('authors.tableActions')}</th>
            </tr>
          </thead>
          <tbody>
            {authors.map((author) => (
              <tr key={authorId(author)}>
                <td>{author.name}</td>
                <td>{author.email}</td>
                <td>{author.location}</td>
                <td>
                  <a
                    href={`https://github.com/${author.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {author.github}
                  </a>
                </td>
                <td>
                  <a
                    href={`https://twitter.com/${author.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {author.twitter}
                  </a>
                </td>
                <td>{author.latest_article_published}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      variant="outline-primary"
                      onClick={() => showEditForm(author)}
                    >
                      {t('authors.edit')}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => handleDelete(author)}
                    >
                      {t('authors.delete')}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{t('authors.empty')}</p>
      )}
    </div>
  );
};

export default Authors;
