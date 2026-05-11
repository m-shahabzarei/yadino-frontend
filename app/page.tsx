import dynamic from "next/dynamic";

import {HomeStructuredData} from "@/shared/seo/home-structured-data";

const LandingPage = dynamic(
  () => import("@/features/landing/components/landing-page").then((mod) => mod.LandingPage),
  {loading: () => <div className="min-h-screen bg-background" />}
);

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />
      <LandingPage />
    </>
  );
}
