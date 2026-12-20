import React from "react";
import { Button, Modal } from "react-bootstrap";
import { useLanguage } from "../i18n/LanguageContext";

const ConsentModal = ({ show, onAccept, onDecline, onOpenPrivacy }) => {
  const { t } = useLanguage();

  return (
    <Modal
      className="consent-modal"
      show={show}
      centered
      backdrop="static"
      keyboard={false}
      aria-labelledby="consent-modal-title"
    >
      <Modal.Header>
        <Modal.Title id="consent-modal-title">{t("consent.title")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>{t("consent.text")}</p>
        <button type="button" className="consent-modal__link" onClick={onOpenPrivacy}>
          {t("footer.privacyPolicy")}
        </button>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onDecline}>
          {t("consent.necessaryOnly")}
        </Button>
        <Button variant="primary" onClick={onAccept}>
          {t("consent.allow")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConsentModal;
