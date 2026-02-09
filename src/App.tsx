import { useState } from "react";
import { ThemeProvider } from "./contexts/theme";
import { AuthProvider } from "./contexts/auth";
import { NotificationProvider } from "./contexts/notifications";
import { CartProvider } from "./contexts/cart";
import { TodoProvider } from "./contexts/todo";
import { StepNavigation } from "./components/StepNavigation";
import { Step1Content } from "./components/Step1Content";
import { Step2Content } from "./components/Step2Content";
import { Step3Content } from "./components/Step3Content";
import { Step4Content } from "./components/Step4Content";
import { NotificationCenter } from "./components/notifications";
import "./App.css";

function App() {
  const [currentStep, setCurrentStep] = useState(1);

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <Step1Content />;
      case 2:
        return <Step2Content />;
      case 3:
        return <Step3Content />;
      case 4:
        return <Step4Content />;
      default:
        return <Step1Content />;
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <CartProvider>
            <TodoProvider>
              <div className="app-container">
                <header style={styles.header}>
                  <h1 style={styles.title}>React Context Learning</h1>
                  <p style={styles.subtitle}>
                    Master Context API through 4 progressive steps
                  </p>
                </header>

                <StepNavigation
                  currentStep={currentStep}
                  onStepChange={setCurrentStep}
                />

                <main style={styles.main}>{renderStepContent()}</main>

                <NotificationCenter />
              </div>
            </TodoProvider>
          </CartProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    marginBottom: "20px",
    paddingBottom: "20px",
    borderBottom: "2px solid #e0e0e0",
  },
  title: {
    fontSize: "36px",
    fontWeight: "bold",
    margin: "0 0 10px 0",
    color: "#333",
  },
  subtitle: {
    fontSize: "16px",
    color: "#888",
    margin: "0",
  },
  main: {
    minHeight: "500px",
  },
};

export default App;
