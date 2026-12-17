import type { Metadata } from "next";
import { PrivacyPolicyView } from "@/components/pages/PrivacyPolicyView";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Polityka prywatności strony Hala Radość — zasady przetwarzania danych z formularza zapytań o wynajem.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

export default function PolitykaPrywatnosciPage() {
  return <PrivacyPolicyView />;
}