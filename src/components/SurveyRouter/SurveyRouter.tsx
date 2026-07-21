"use client";

import { useEffect } from "react";
import type { SurveyAssignment } from "../../lib/surveyRouting";

const REDIRECT_DELAY = 800;

type SurveyRouterProps = {
  assignment: SurveyAssignment;
};

export default function SurveyRouter({
  assignment,
}: SurveyRouterProps) {
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      window.location.replace(assignment.url);
    }, REDIRECT_DELAY);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [assignment.url]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "#ffffff",
        textAlign: "center",
      }}
    >
      <section>
        <p
          style={{
            margin: 0,
            fontSize: "16px",
            lineHeight: 1.5,
          }}
        >
          Redirigiendo a la encuesta…
        </p>

        <noscript>
          <p>
            JavaScript está desactivado.{" "}
            <a href={assignment.url}>Ingresá a la encuesta desde aquí.</a>
          </p>
        </noscript>
      </section>
    </main>
  );
}