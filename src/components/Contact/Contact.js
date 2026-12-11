import React, { useState, useRef, useEffect } from "react";
import { FiCopy, FiCheck, FiArrowUpRight } from "react-icons/fi";
import { ContactWrapper, EmailRow, Email, CopyButton } from "./ContactElements";

const EMAIL = "walliegaynor29@gmail.com";

function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <ContactWrapper id="contact">
      <div className="Container">
        <h2 className="SectionTitle">Get In Touch</h2>
        <EmailRow>
          <Email href={`mailto:${EMAIL}`}>{EMAIL}</Email>
          <div className="actions">
            <CopyButton type="button" onClick={copyToClipboard}>
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </CopyButton>
            <a className="btn PrimaryBtn" href={`mailto:${EMAIL}`}>
              Send Email
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </EmailRow>
      </div>
    </ContactWrapper>
  );
}

export default Contact;
