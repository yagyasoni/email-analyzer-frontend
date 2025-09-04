import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const generateSubject = async () => {
    try {
      const response = await axios.get("https://email-analyzer-backend-hdn1.onrender.com/email/generate-subject");
      setSubject(response.data.subject);
      setEmail(response.data.email);
      setError("");
    } catch (err) {
      setError("Failed to generate subject: " + err.message);
    }
  };

  const processEmail = async () => {
    try {
      const response = await axios.post("https://email-analyzer-backend-hdn1.onrender.com/email/process", { subject });
      setResult(response.data);
      setError("");
    } catch (err) {
      setError("Failed to process email: " + err.message);
      if (err.response?.data?.availableSubjects) {
        setError(`Failed to process email: ${err.message}. Available subjects: ${err.response.data.availableSubjects.join(", ")}`);
      }
    }
  };

  const getLatest = async () => {
    try {
      const response = await axios.get("https://email-analyzer-backend-hdn1.onrender.com/email/latest");
      setResult(response.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch latest result: " + err.message);
    }
  };

  return (
    <div className="App">
      <h1>Email Analyzer</h1>
      <button onClick={generateSubject}>Generate Subject</button>
      {subject && (
        <div>
          <p>Subject: {subject}</p>
          <p>Email: {email}</p>
          <p>Send an email to {email} with subject: {subject}</p>
          <button onClick={processEmail}>Process Email</button>
        </div>
      )}
      <button onClick={getLatest}>Get Latest Result</button>
      {result && (
        <div>
          <h2>Result</h2>
          <p>ESP: {result.espType}</p>
          <p>Receiving Chain: {result.receivingChain?.join(", ")}</p>
        </div>
      )}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
    </div>
  );
}

export default App;
