import type { ReactNode } from "react";

const POSTAL_CITY = "80-863 Gdańsk";

/** Keeps postal code + city on one line wherever the address is shown. */
export function AddressText({ text }: { text: string }): ReactNode {
  const index = text.indexOf(POSTAL_CITY);
  if (index === -1) return text;

  return (
    <>
      {text.slice(0, index)}
      <span className="whitespace-nowrap">{POSTAL_CITY}</span>
      {text.slice(index + POSTAL_CITY.length)}
    </>
  );
}
