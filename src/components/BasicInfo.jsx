import React from "react";

const BasicInfo = ({ isFormValid, formValues,setActiveTabId, handleFormChange }) => {
  const fullName = formValues?.fullName || "";
  const emailAddress = formValues?.emailAddress || "";

  return (
    <div
      className="container"
      style={{ display: "flex", flexDirection: "column" }}
    >
      <label htmlFor="fullName"> Full Name</label>
      <input
        type="text"
        id="fullName"
        placeholder="Your Full name..."
        value={fullName}
        onChange={handleFormChange}
      />
      <label htmlFor="emailAddress"> Email Address</label>
      <input
        type="email"
        id="emailAddress"
        value={emailAddress}
        placeholder="Your Email Address..."
        onChange={handleFormChange}
      />

      <button
        onClick={() => setActiveTabId((prev) => prev + 1)}
        disabled={!isFormValid}
      >
        Next
      </button>
    </div>
  );
};

export default BasicInfo;
