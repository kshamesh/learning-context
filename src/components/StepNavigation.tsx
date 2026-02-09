import React from "react";

interface StepNavigationProps {
  currentStep: number;
  onStepChange: (step: number) => void;
}

export const StepNavigation: React.FC<StepNavigationProps> = ({
  currentStep,
  onStepChange,
}) => {
  const steps = [
    { number: 1, title: "Theme Context" },
    { number: 2, title: "Multiple Contexts" },
    { number: 3, title: "useReducer Pattern" },
    { number: 4, title: "Performance" },
  ];

  return (
    <div style={styles.navContainer}>
      <div style={styles.navTabs}>
        {steps.map((step) => (
          <button
            key={step.number}
            onClick={() => onStepChange(step.number)}
            style={{
              ...styles.navButton,
              ...(currentStep === step.number
                ? styles.navButtonActive
                : styles.navButtonInactive),
            }}
          >
            Step {step.number}
            <br />
            <span style={styles.navButtonSubtitle}>{step.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  navContainer: {
    marginBottom: "30px",
    borderBottom: "2px solid #e0e0e0",
  },
  navTabs: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  navButton: {
    padding: "12px 20px",
    fontSize: "14px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px 8px 0 0",
    cursor: "pointer",
    transition: "all 0.3s ease",
    minWidth: "150px",
  },
  navButtonActive: {
    backgroundColor: "#4a90e2",
    color: "white",
    borderBottom: "3px solid #357abd",
  },
  navButtonInactive: {
    backgroundColor: "#f0f0f0",
    color: "#666",
    border: "1px solid #ddd",
  },
  navButtonSubtitle: {
    fontSize: "12px",
    opacity: 0.8,
    display: "block",
    marginTop: "4px",
  },
};
