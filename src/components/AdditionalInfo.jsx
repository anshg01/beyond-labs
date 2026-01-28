import React from "react";

const AdditionalDetails = ({
  isFormValid,
  formValues,
  setActiveTabId,
  handleFormChange,
  handleSubmit
}) => {
  const roleValues = [
    { id: "developer", value: "Developer" },
    { id: "designer", value: "Designer" },
    { id: "manager", value: "Manager" },
  ];

  const role = formValues?.role || "";
  const tAndC = formValues?.tAndC || "";


  return (
    <div className="additionalDetails">
      <div className="role">
        <label htmlFor="role"> Please select your role from dropdown:</label>
        <select name="role" id="role" onChange={handleFormChange}>
          {roleValues.map((role) => (
            <option key={role?.id}>{role?.value}</option>
          ))}
        </select>
      </div>
      <div className="terms&con" style={{ display: "flex" }}>
        <input
          type="checkbox"
          name="tAndC"
          id="tAndC"
          onChange={handleFormChange}
        />
        <p>Accept Terms & Conditions</p>
      </div>

      <button onClick={() => setActiveTabId((prev) => prev - 1)}>Back</button>
      <button disabled={!isFormValid} onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default AdditionalDetails;
