import React, { useState } from "react";
import "./CustomerService.css";

import phoneIcon from "../../icons/Phone.png";
import messageIcon from "../../icons/Message.png";
import propertyIcon from "../../icons/Property.png";
import arrowIcon from "../../icons/Arrow.png";

const faqs = [
  {
    q: "Can I cancel my booking?",
    a: "Yes, you can cancel your booking depending on the cancellation policy of your reservation."
  },
  {
    q: "If I need to cancel my booking, will I pay a fee?",
    a: "Some bookings are free to cancel, while others may charge a fee. Please check your booking details."
  },
  {
    q: "Who's going to charge my credit card and when?",
    a: "The property or EasySet24 will charge your card based on the payment terms of your booking."
  },
  {
    q: "Can I make changes to my booking (i.e. change dates)?",
    a: "In most cases yes, depending on availability and the property's policy."
  },
  {
    q: "I can't find my confirmation email. What should I do?",
    a: "Please check your spam folder or contact our support team for assistance."
  },
  {
    q: "Can I make a reservation without a credit card?",
    a: "Some properties allow this option. Availability depends on the property."
  },
  {
    q: "Why was I charged?",
    a: "Charges depend on the payment policy of your booking and selected services."
  },
  {
    q: "How do I find out if properties allow pets?",
    a: "Pet policies are listed in the property details section of your booking."
  }
];

const CustomerService = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="preferences-page">
      <div className="pref-card">

        {/* Header */}
        <div className="pref-header-main">
          <h2 className="pref-main-title">Customer Service</h2>
          <p className="pref-main-subtitle">
            How can we help? We're available 24 hours a day.
          </p>
        </div>

        {/* Contact cards */}
        <div className="cs-cards">
          <div className="cs-card">
            <img src={phoneIcon} alt="Phone" />
            <div>
              <h4>Call us</h4>
              <p>
                For anything urgent, you can call us 24/7 at a local or
                international phone number.
              </p>
            </div>
          </div>

          <div className="cs-card">
            <img src={messageIcon} alt="Message" />
            <div>
              <h4>Send us a message</h4>
              <p>
                Contact our agents about your booking, and we'll reply as soon
                as possible.
              </p>
            </div>
          </div>

          <div className="cs-card">
            <img src={propertyIcon} alt="Property" />
            <div>
              <h4>Contact the property</h4>
              <p>
                For details about your stay, they usually know best.
              </p>
            </div>
          </div>
        </div>

        {/* Help center button */}
        <button className="cs-help-btn">Go To The Help Center</button>

        {/* Help Center Info */}
        <div className="cs-help-info">
          <h3>Our Help Center</h3>

          <div className="cs-info-item">
            <h4>Tailor-made Customer Service</h4>
            <p>
              Tell us what's happening and we'll guide you through what to do next.
            </p>
          </div>

          <div className="cs-info-item">
            <h4>Contact us anytime</h4>
            <p>
              Send us a message or pick up the phone – our agents are always available.
            </p>
          </div>

          <div className="cs-info-item">
            <h4>All the important things in one place</h4>
            <p>
              Call or message the property, and see all the essential information about your stay.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="cs-faq">
          <h3>Frequently asked questions</h3>

          <div className="faq-list">
            {faqs.map((item, index) => (
              <div key={index} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  <span>{item.q}</span>
                  <img
                    src={arrowIcon}
                    alt="Arrow"
                    className={openIndex === index ? "open" : ""}
                  />
                </button>

                {openIndex === index && (
                  <p className="faq-answer">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CustomerService;
