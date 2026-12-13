"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { InquiryConfigurator } from "./InquiryConfigurator";

type Props = {
  className?: string;
  showHeading?: boolean;
};

function InquiryConfiguratorWithKey(props: Props) {
  const searchParams = useSearchParams();
  const typ = searchParams.get("typ") ?? "default";
  return <InquiryConfigurator key={typ} {...props} />;
}

export function InquiryConfiguratorLazy(props: Props) {
  return (
    <Suspense
      fallback={
        <section
          id="konfigurator"
          className="section-anchor bg-warm-white"
        >
          <div className="container-site">
            <div className="h-96 animate-pulse rounded-[2px] border border-border-light bg-paper" />
          </div>
        </section>
      }
    >
      <InquiryConfiguratorWithKey {...props} />
    </Suspense>
  );
}
