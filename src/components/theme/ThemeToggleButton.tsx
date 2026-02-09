import { useTheme } from "../../contexts/theme";

// This component also consumes the theme context
// Notice how we can use the context in any component without prop drilling!
export default function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
        backgroundColor: theme === "light" ? "#007bff" : "#ffc107",
        color: theme === "light" ? "white" : "black",
        border: "none",
        borderRadius: "4px",
      }}
    >
      Current: {theme} - Click to toggle
    </button>
  );
}
