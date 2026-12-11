"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSurvey, type Question } from "@/lib/store";

export default function NewSurvey() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState<Question[]>([
    { id: "q1", type: "single", text: "", options: ["Yes", "No"] },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: `q${questions.length + 1}`, type: "single", text: "", options: ["Yes", "No"] },
    ]);
  };

  const submit = () => {
    if (!title.trim()) {
      setError("Please enter a survey title");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const id = `s-${Date.now()}`;
      createSurvey({
        id,
        title,
        questions,
        createdAt: new Date().toISOString(),
      });
      router.push(`/surveys/view?id=${id}`);
    } catch {
      setError("Failed to create survey. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <Link href="/" style={{ display: "inline-block", marginBottom: "16px", color: "#667eea", textDecoration: "none", fontSize: "14px" }}>← Back to home</Link>
      <h1>New Survey</h1>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid #ef4444',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '16px',
          color: '#ef4444',
          fontSize: '14px',
        }}>
          {error}
        </div>
      )}

      <input
        placeholder="Survey title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "16px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "16px",
        }}
      />

      {questions.map((q, i) => (
        <div key={q.id} style={{ marginBottom: "16px", padding: "12px", border: "1px solid #e2e8f0", borderRadius: "8px", background: 'white' }}>
          <input
            placeholder={`Question ${i + 1}`}
            value={q.text}
            onChange={(e) => {
              const qs = [...questions];
              qs[i] = { ...qs[i], text: e.target.value };
              setQuestions(qs);
            }}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #e2e8f0",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
        </div>
      ))}

      <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
        <button
          onClick={addQuestion}
          style={{
            background: 'white',
            color: '#667eea',
            border: '2px solid #667eea',
            padding: '12px 24px',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          Add Question
        </button>

        <button
          onClick={submit}
          disabled={!title || isSubmitting}
          style={{
            background: !title || isSubmitting ? '#cbd5e1' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            padding: '12px 32px',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '14px',
            cursor: !title || isSubmitting ? 'not-allowed' : 'pointer',
            opacity: !title || isSubmitting ? 0.6 : 1,
          }}
        >
          {isSubmitting ? 'Creating...' : 'Create Survey'}
        </button>
      </div>
    </main>
  );
}
