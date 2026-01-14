//Accounts.tsx

import { useState } from 'react';
import './Accounts.css';
import profileIcon from '../../icons/Profile.png';
import preferencesIcon from '../../icons/Preferences.png';
import paymentIcon from '../../icons/Payment.png';
import helpIcon from '../../icons/Help2.png';
import settingsIcon from '../../icons/Settings.png';
import ProfileEdit from './ProfileEdit';
import arrowIcon from '../../icons/Arrow.png';
import Preferences from "./Preferences";
import Payment from "./Payment";
import Help from "./Help";
import Settings from "./Settings"; 





const Accounts = () => {
  const [activeSection, setActiveSection] = useState('Profile');

  const sections = [
    {
      id: 'Profile',
      title: 'Profile',
      icon: profileIcon
    },
    {
      id: 'Preferences',
      title: 'Preferences',
      icon: preferencesIcon
    },
    {
      id: 'Payment',
      title: 'Payment',
      icon: paymentIcon
    },
    {
      id: 'Help',
      title: 'Help',
      icon: helpIcon
    },
    {
      id: 'Settings',
      title: 'Setting',
      icon: settingsIcon
    }
  ];

  // Profile section data
  const profileData = {
    basicInfo: {
      title: 'Basic Information',
      subtitle: 'Make Sure This Information Matches Your Travel ID, Like Your Passport Or License.',
      fields: [
        { label: 'Full Name', value: 'Anna Carolina' },
        { label: 'Date Of Birth', value: 'Not Provided', isPlaceholder: true },
        { label: 'Bio', value: 'Not Provided', isPlaceholder: true },
        { label: 'Disability', value: 'None' },
        { label: 'Accessibility Needs', value: 'Not Provided', isPlaceholder: true },
        { label: 'Gender', value: 'Not Provided', isPlaceholder: true }
      ]
    },
    contact: {
      title: 'Contact',
      subtitle: 'Receive Account Activity Alerts And Trip Updates By Sharing This Information.',
      fields: [
        { label: 'Mobile Number', value: 'Not Provided', isPlaceholder: true },
        { label: 'Email', value: 'Annacarolina@Gmail.Com' },
        { label: 'Emergency Contact', value: '', isPlaceholder: true },
        { label: 'Address', value: 'Not Provided', isPlaceholder: true }
      ]
    }
  };
const [isEditing, setIsEditing] = useState(false);

const [profileFormValues, setProfileFormValues] = useState({
  firstName: "",
  middleName: "",
  lastName: "",
  bio: "",
  month: "",
  day: "",
  year: "",
  gender: "",
  accessibility: "",
});

const startEditing = () => setIsEditing(true);

const saveProfile = (updatedData: any) => {
  setProfileFormValues(updatedData);
  setIsEditing(false);
};


  return (
    <div className="accounts-page">
      <div className="accounts-container">
        <aside className="accounts-sidebar">
          <div className="user-info-card">
            <h2 className="sidebar-greeting">Hi, Anna</h2>
            <p className="sidebar-email">Annacarinna@Gmail.com</p>
          </div>
          
          <p className="sidebar-description">
            Manage your profile, rewards, and preferences for all our brands in one place.
          </p>
          
          <nav className="sidebar-nav">
            {sections.map((section) => (
              <button
                key={section.id}
                className={`sidebar-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <img src={section.icon} alt={section.title} className="sidebar-icon" />
                <span className="sidebar-text">{section.title}</span>
                <img src={arrowIcon} alt="arrow" className="sidebar-arrow" />

              </button>
            ))}
            <a href="/login" className="sidebar-item sign-out-item">
              <span className="sidebar-text">Sign Out</span>
              
            </a>
          </nav>
        </aside>

        <main className="accounts-content">

  {/* --- PROFILE SECTION --- */}
  {activeSection === "Profile" && (
    isEditing ? (
      <ProfileEdit
        initialData={profileFormValues}
        onSave={saveProfile}
        onCancel={() => setIsEditing(false)}
      />
    ) : (
      <div className="profile-card">

        {/* Basic Information Section */}
        <div className="info-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Basic Information</h2>
              <p className="section-subtitle">
                Make Sure This Information Matches Your Travel ID, Like Your Passport Or License.
              </p>
            </div>
            <button className="edit-button" onClick={startEditing}>Edit</button>
          </div>

          <div className="info-fields">
            {profileData.basicInfo.fields.map((field, index) => (
              <div key={index} className="field-item">
                <span className="field-label">{field.label}:</span>
                <span className={`field-value ${field.isPlaceholder ? "placeholder" : ""}`}>
                  {field.value || "Not Provided"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="info-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Contact</h2>
              <p className="section-subtitle">
                Receive Account Activity Alerts And Trip Updates By Sharing This Information.
              </p>
            </div>
            <button className="edit-button" onClick={startEditing}>Edit</button>
          </div>

          <div className="info-fields contact-fields">
            {profileData.contact.fields.map((field, index) => (
              <div key={index} className="field-item">
                <span className="field-label">{field.label}:</span>
                <span className={`field-value ${field.isPlaceholder ? "placeholder" : ""}`}>
                  {field.value || "Not Provided"}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    )
  )}

  {activeSection === "Preferences" && <Preferences />}
  {activeSection === "Payment" && <Payment />}

{activeSection === "Help" && <Help />}
{activeSection === "Settings" && <Settings />}


</main>

      </div>
    </div>
  );
};

export default Accounts;
