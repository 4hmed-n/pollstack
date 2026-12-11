"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { listSurveys, type Survey } from "@/lib/store";

export default function Surveys() {
  const [surveys, setSurveys] = useState<Survey[]>([]);

  useEffect(() => {
    setSurveys(listSurveys());
  }, []);

  return (
    <main>
      <h1>Surveys</h1>
      {surveys.length === 0 ? (
        <p>No surveys yet.</p>
      ) : (
        <ul>
          {surveys.map((s) => (
            <li key={s.id}>
              <Link href={`/surveys/view?id=${s.id}`}>{s.title}</Link>
            </li>
          ))}
        </ul>
      )}
      <Link href="/new">Create new survey</Link>
    </main>
  );
}
