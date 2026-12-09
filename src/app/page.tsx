import type { Metadata } from "next";
import { KropsBehaviors } from "@/components/krops/KropsBehaviors";
import { KropsPage } from "@/components/krops/KropsPage";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.krops.tech/",
  },
};

export default function Home() {
  return (
    <>
      <KropsPage />
      <KropsBehaviors />
    </>
  );
}
