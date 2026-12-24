
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import ContactHero from "../component/contact/ContactHero";
import ContactForm from "../component/contact/ContactFrom";
import EnquiryPopup from "../component/contact/EnquiryPopup";

const ContactPage = () => {
  const location = useLocation();

  const isEnquiryPage = location.hash === "#send-enquiry";
  const propertyName = location.state?.propertyName || "";

  useEffect(() => {
    if (location.hash === "#contact-form") {
      const scrollToForm = () => {
        const form = document.getElementById("contact-form");

        if (form) {
          form.scrollIntoView({
            behavior: "instant",
            block: "start",
          });
        }
      };

      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToForm);
      });
    }
  }, [location.pathname, location.hash]);

  return (
    <div>
      <ContactHero />

      <ContactForm />

      {isEnquiryPage && (
        <EnquiryPopup
          propertyName={propertyName}
          onClose={() => {
            window.history.replaceState({}, "", "/contact");
          }}
        />
      )}
    </div>
  );
};

export default ContactPage;
