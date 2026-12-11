"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { getSurvey, getResponses, type Survey, type Response } from "@/lib/store";

function ResultsContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [responses, setResponses] = useState<Response[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!id) return;
    setSurvey(getSurvey(id) ?? null);
    setResponses(getResponses(id));
    setLoaded(true);
  }, [id]);

  if (!loaded) return <div>Loading...</div>;
  if (!survey) return <div>Survey not found.</div>;

  const firstQuestion = survey.questions[0];
  const chartData =
    firstQuestion?.options?.map((opt) => ({
      name: opt,
      count: responses.filter((r) => r.answers[firstQuestion.id] === opt).length,
    })) || [];

  return (
    <main>
      <Link href="/surveys" style={{ display: "inline-block", marginBottom: "16px", color: "#667eea", textDecoration: "none", fontSize: "14px" }}>← Back to surveys</Link>
      <h1>{survey.title} - Results</h1>
      <p>{responses.length} responses</p>

      {firstQuestion && chartData.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <h2>{firstQuestion.text}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </main>
  );
}

export default function SurveyResults() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
