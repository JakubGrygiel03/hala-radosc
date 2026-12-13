import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

const PDF_HREF = "/karta-obiektu-hala-radosc.pdf";

export function PrintButton({
  label = "Pobierz Kartę Obiektu (PDF)",
}: {
  label?: string;
}) {
  return (
    <Button
      href={PDF_HREF}
      target="_blank"
      rel="noopener noreferrer"
      variant="primary"
      className="no-print"
    >
      <FileDown className="size-4" aria-hidden />
      {label}
    </Button>
  );
}
