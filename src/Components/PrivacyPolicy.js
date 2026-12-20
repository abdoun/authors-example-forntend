import React from "react";
import { Button, Modal } from "react-bootstrap";
import { PRIVACY_LANGUAGES, PRIVACY_POLICY } from "./privacyPolicyContent";
import { useLanguage } from "../i18n/LanguageContext";

const INLINE_PATTERN = /(\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;

function renderInline(text, keyPrefix) {
  return text.split(INLINE_PATTERN).map((part, index) => {
    const key = `${keyPrefix}-${index}`;

    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const external = /^https?:/i.test(href);
      return (
        <a
          key={key}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>
      );
    }

    return part;
  });
}

const Section = ({ number, title, paragraphs }) => (
  <section className="privacy-section">
    <h5>
      <span className="privacy-section__number">{number}</span>
      {title}
    </h5>
    {paragraphs.map((block, index) =>
      Array.isArray(block) ? (
        <ul key={index}>
          {block.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `${index}-${itemIndex}`)}</li>
          ))}
        </ul>
      ) : (
        <p key={index}>{renderInline(block, String(index))}</p>
      )
    )}
  </section>
);

const PrivacyPolicy = ({ show, onHide }) => {
  const { language, setLanguage, t } = useLanguage();
  const content = PRIVACY_POLICY[language];
  const languageMeta =
    PRIVACY_LANGUAGES.find((option) => option.code === language) || PRIVACY_LANGUAGES[0];

  return (
    <Modal className="privacy-modal" show={show} onHide={onHide} size="lg" centered scrollable>
      <Modal.Header closeButton closeLabel={t("common.close")}>
        <div>
          <Modal.Title>{content.title}</Modal.Title>
          <p className="privacy-subtitle mb-0">{content.subtitle}</p>
        </div>
      </Modal.Header>

      <Modal.Body>
        <div
          className="privacy-language-switcher"
          role="group"
          aria-label={content.languageLabel}
        >
          {PRIVACY_LANGUAGES.map((option) => (
            <button
              key={option.code}
              type="button"
              aria-pressed={option.code === language}
              onClick={() => setLanguage(option.code)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="privacy-content" lang={language} dir={languageMeta.dir}>
          {content.translationNote && (
            <p className="privacy-translation-note">{content.translationNote}</p>
          )}

          <div className="privacy-callout">{content.demoNotice}</div>

          {content.sections.map((section, index) => (
            <Section
              key={section.title}
              number={index + 1}
              title={section.title}
              paragraphs={section.paragraphs}
            />
          ))}
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="primary" onClick={onHide}>
          {content.close}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PrivacyPolicy;
