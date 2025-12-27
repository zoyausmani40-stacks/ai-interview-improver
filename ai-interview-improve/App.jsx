import { useState } from "react";
import "./index.css";

function App() {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const improveAnswer = async () => {
    if (!answer) return;

    setLoading(true);
    setResult("Improving your answer...");

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer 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",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are an interview coach. Improve answers professionally.",
            },
            {
              role: "user",
              content: `Improve this interview answer:\n\n${answer}`,
            },
          ],
        }),
      }
    );

    const data = await response.json();
    setResult(data.choices?.[0]?.message?.content || "Error occurred");
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🎯 AI Interview Improver</h1>

      <textarea
        placeholder="Type your interview answer here..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button onClick={improveAnswer} disabled={loading}>
        {loading ? "Improving..." : "Improve Answer"}
      </button>

      <div className="output">{result}</div>
    </div>
  );
}

export default App;
