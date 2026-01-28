import { useCallback, useState } from "react";
import AdditionalDetails from "./AdditionalInfo";
import BasicInfo from "./BasicInfo";

const Home = () => {
  const tabConfig = [
    { id: 1, title: "Basic Information", Component: BasicInfo },
    { id: 2, title: "Additional Details", Component: AdditionalDetails },
  ];

  const [activeTabId, setActiveTabId] = useState(0);
  const [formValues, setFormValues] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  const handleTabChange = (id) => {
    setActiveTabId(id);
  };

  const validateForm = useCallback(
    (formValues) => {
      if (!formValues) return false;
      const { fullName, emailAddress, role, tAndC } = formValues;
      console.log(fullName, emailAddress, role, tAndC);

      if (!fullName || !emailAddress) return false;

      if (fullName?.length === 0 || emailAddress?.length === 0) return false;

      if (activeTabId > 0) {
        if (!role || !tAndC) return false;

        if (role?.length === 0 || tAndC?.length === 0) return false;
      }

      return true;
    },
    [activeTabId],
  );

  const handleFormChange = (e) => {
    const id = e.target.id;
    const value = id === "tAndC" ? e.target.checked : e.target.value.trim();

    setFormValues((prev) => {
      const newFormValues = { ...prev };
      newFormValues[id] = value;

      const checkFormValid = validateForm(newFormValues);

      console.log(checkFormValid, newFormValues);

      setIsFormValid(checkFormValid);
      setFormValues(newFormValues);
    });
  };

  const handleSubmit = () => {
    setIsFormSubmitted(true);
  };

  const TabComponent = tabConfig?.[activeTabId].Component;

  return (
    <div
      className="form"
      style={{
        alignItems: "center",
        margin: "auto",
        justifyContent: "center",
      }}
    >
      <div className="tab-container" style={{ display: "flex" }}>
        {tabConfig.map((tab) => {
          const { id, title } = tab;
          return (
            <button key={id} onClick={() => handleTabChange(id)}>
              {title}
            </button>
          );
        })}
      </div>
      <div
        className="tab-component"
        style={{ margin: "10px", border: "1px solid gray", maxWidth: "400px" }}
      >
        <TabComponent
          isFormValid={isFormValid}
          formValues={formValues}
          setActiveTabId={setActiveTabId}
          handleFormChange={handleFormChange}
          handleSubmit={handleSubmit}
        />
      </div>

      {isFormSubmitted && (
        <div className="summary">
          <div className="name">Full Name: {formValues?.fullName}</div>
          <div className="name">Email: {formValues?.emailAddress}</div>
          <div className="name">Role: {formValues?.role}</div>
          <div className="name">
            Terms Accepted: {formValues?.tAndC ? "Yes" : "No"}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
