// src/App.tsx
import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import { CareerChatbot } from "./components/chatbot/CareerChatbot";

export default function App() {
  return (
    <>
      <AppRoutes />
      {/* Global Chatbot - Available on all pages */}
      <CareerChatbot />
    </>
  );
}