"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PrintButton({ label = "Drukuj / Zapisz Kartę Obiektu jako PDF" }: { label?: string }) {
  return (
    <Button
      type="button"
      variant="primary"
      className="no-print"
      onClick={() => window.print()}
    >
      <Printer className="size-4" aria-hidden />
      {label}
    </Button>
  );
}
