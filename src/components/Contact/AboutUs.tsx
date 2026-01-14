import React from "react";
import "./AboutUs.css";

// Icons
import linkedinIcon from "../../icons/LinkedIn.png";
import leftC from "../../icons/left-c.png";
import wave from "../../icons/Wave.png";
import travel from "../../icons/Travel.png";
import around from "../../icons/Around.png";
import circle from "../../icons/Cirkel.png";
import travelia from "../../icons/Travelia.png";
import rightC from "../../icons/right-c.png";

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* Main intro card */}
      <div className="about-card">
        <h2 className="about-title">Welcome to EasySet24 !</h2>

        <p className="about-text">
          We are a dynamic team of travel professionals dedicated to simplifying your travel
          experience by curating flight and accommodation services on a user-friendly platform.
          Committed to quality and assurance, EasySet24 strives to transform your journey into a
          fearless and enjoyable adventure. We appreciate your trust in us, and since the year 2023,
          we've been committed to serving your travel needs. Feel free to reach out with any
          questions or requirements – we're here for you.
        </p>

        {/* Founders */}
        <h3 className="founders-title">EasySet24 Founded By</h3>

        <div className="founders-row">
          {/* CEO */}
          <div className="founder-block">
            <div className="founder-header">
              <span className="role">CEO :</span> <span className="name">Jessica Miller</span>
              <img src={linkedinIcon} alt="LinkedIn" className="linkedin-icon" />
            </div>
            <p className="founder-desc">
              Jessica is known for unwavering integrity and transparent leadership.
            </p>
            <p className="founder-sub">Over 15 years in executive roles.</p>
          </div>

          {/* COO */}
          <div className="founder-block">
            <div className="founder-header">
              <span className="role">COO :</span> <span className="name">Emily Davis</span>
              <img src={linkedinIcon} alt="LinkedIn" className="linkedin-icon" />
            </div>
            <p className="founder-desc">
              Emily is recognized for ethical business operations.
            </p>
            <p className="founder-sub">
              Over 10 years extensive background in optimizing operational processes.
            </p>
          </div>

          {/* CMO */}
          <div className="founder-block">
            <div className="founder-header">
              <span className="role">CMO :</span> <span className="name">John Smith</span>
              <img src={linkedinIcon} alt="LinkedIn" className="linkedin-icon" />
            </div>
            <p className="founder-desc">
              He values honesty in advertising and respects customer privacy.
            </p>
            <p className="founder-sub">
              Proven over 10 years of track record in developing and implementing ethical marketing
              strategies.
            </p>
          </div>

          {/* CFO */}
          <div className="founder-block">
            <div className="founder-header">
              <span className="role">CFO :</span> <span className="name">Olivia Wilson</span>
              <img src={linkedinIcon} alt="LinkedIn" className="linkedin-icon" />
            </div>
            <p className="founder-desc">
              Olivia is committed to financial transparency and compliance.
            </p>
            <p className="founder-sub">Over a decade of financial leadership.</p>
          </div>
        </div>
      </div>

      {/* 2×2 cards */}
      <div className="grid-section">
        <div className="grid-item">
          <h3 className="grid-title">Vision</h3>
          <p>
            Our vision is to be a leading and trusted name in the travel industry, recognized for our
            commitment to simplifying travel and enhancing the overall experience for our customers.
            Since 2023, and into the future, we envision EasySet24 as the preferred choice for
            travellers.
          </p>
        </div>

        <div className="grid-item">
          <h3 className="grid-title">Our Goal</h3>
          <p>
            To streamline and simplify the travel experience for our customers by providing
            convenient access to curated flight and accommodation services through an easy-to-use
            platform. Our goal is to make travel hassle-free and enjoyable, ensuring that our
            customers can embark on their journeys with confidence and ease.
          </p>
        </div>

        <div className="grid-item">
          <h3 className="grid-title">Mission</h3>
          <p>
            EasySet24 is on a mission to be the go-to platform for travelers seeking quality and
            assurance in their travel arrangements. We are dedicated to offering user-friendly
            services that transform each journey into a fearless and enjoyable adventure. Our mission
            is to provide reliable and convenient travel solutions while building and maintaining the
            trust of our customers.
          </p>
        </div>

        <div className="grid-item special">
          <h3 className="grid-title black">What Made Us Successful ?</h3>
          <p>
            Join us and be part of our dynamic team, where your skills and talents can thrive!
            <br />
            <span className="blue">read our employee stories ...!</span>
            <br />
            <span className="big-number">254+</span>
            <br />
            <span className="vacant">Vacant Careers</span>
          </p>

          <button className="find-more-btn">Find More</button>
        </div>
      </div>

      {/* Partners */}
      <h2 className="partners-title">We Work With</h2>

      <div className="partners-row">
        <img src={leftC} alt="" />
        <img src={wave} alt="" />
        <img src={travel} alt="" />
        <img src={around} alt="" />
        <img src={circle} alt="" />
        <img src={travelia} alt="" />
        <img src={rightC} alt="" />
      </div>
    </div>
  );
};

export default AboutUs;
