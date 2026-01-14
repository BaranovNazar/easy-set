import React, { useState } from "react";
import "./ProfileEdit.css";

type Props = {
  initialData: any;
  onSave: (data: any) => void;
  onCancel: () => void;
};

const ProfileEdit: React.FC<Props> = ({ onSave }) => {
  const [form, setForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    bio: "",
    birthMonth: "",
    birthDay: "",
    birthYear: "",
    gender: "",
    accessibility: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const save = () => {
    onSave(form);
  };

  return (
    <div className="profile-edit-wrapper">
      <h2 className="edit-title">Basic Information</h2>
      <p className="edit-subtitle">
        Make Sure This Information Matches Your Travel ID, Like Your Passport Or License.
      </p>

      {/* FULL NAME */}
      <div className="edit-block">
        <h3 className="edit-label">Full Name</h3>

        <input
          className="edit-input"
          placeholder="First Name *"
          value={form.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
        />

        <input
          className="edit-input"
          placeholder="Middle Name"
          value={form.middleName}
          onChange={(e) => handleChange("middleName", e.target.value)}
        />

        <input
          className="edit-input"
          placeholder="Last Name *"
          value={form.lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
        />
      </div>

      {/* ABOUT YOU */}
      <div className="edit-block">
        <h3 className="edit-label">About You</h3>

        <div className={`bio-wrapper ${form.bio ? 'has-text' : ''}`}>
  <textarea
    className="edit-textarea"
    value={form.bio}
    onChange={(e) => handleChange("bio", e.target.value)}
  />
</div>


      </div>

      {/* DATE OF BIRTH */}
      <div className="edit-block">
        <h3 className="edit-label">Date of Birth</h3>

        <div className="dob-row">
          <input
            className="edit-input small"
            placeholder="Month (MM)"
            value={form.birthMonth}
            onChange={(e) => handleChange("birthMonth", e.target.value)}
          />

          <input
            className="edit-input small"
            placeholder="Day (DD)"
            value={form.birthDay}
            onChange={(e) => handleChange("birthDay", e.target.value)}
          />

          <input
            className="edit-input small"
            placeholder="Year (YYYY)"
            value={form.birthYear}
            onChange={(e) => handleChange("birthYear", e.target.value)}
          />
        </div>
      </div>

      {/* GENDER */}
      <div className="edit-block">
        <h3 className="edit-label">Gender</h3>

        <label className="radio-row">
          <input
            type="radio"
            name="gender"
            value="female"
            checked={form.gender === "female"}
            onChange={(e) => handleChange("gender", e.target.value)}
          />
          Female
        </label>

        <label className="radio-row">
          <input
            type="radio"
            name="gender"
            value="male"
            checked={form.gender === "male"}
            onChange={(e) => handleChange("gender", e.target.value)}
          />
          Male
        </label>
      </div>

      
      <div className="edit-block">
  <h3 className="edit-label">Accessibility Needs</h3>
  <select
    value={form.accessibility || ""}
    onChange={(e) => handleChange("accessibility", e.target.value)}
    className="edit-select"
  >
    <option value="" disabled hidden>
      Choose an option
    </option>
    <option value="Option 1">Option 1</option>
    <option value="Option 2">Option 2</option>
    <option value="Option 3">Option 3</option>
  </select>
</div>


      {/* SAVE BUTTON */}
      <button className="save-button" onClick={save}>
        Save
      </button>
    </div>
  );
};

export default ProfileEdit;
