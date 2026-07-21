import { Suspense } from "react";
import CampaignEntry from "../components/CampaignEntry/CampaignEntry";

export default function HomePage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <CampaignEntry />
    </Suspense>
  );
}

function PageLoading() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <p>Cargando…</p>
    </main>
  );
}