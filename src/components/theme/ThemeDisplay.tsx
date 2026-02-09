import { useTheme } from "../../contexts/theme";

// This component consumes the theme context
export default function ThemeDisplay() {
  const { theme } = useTheme();

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      <p>
        Current theme: <strong>{theme}</strong>
      </p>
      <p>This component automatically updates when the theme changes!</p>
    </div>
  );
}
