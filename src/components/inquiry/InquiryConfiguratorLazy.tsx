"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

type Props = {
  className?: string;
  showHeading?: boolean;
};

function ConfiguratorSkeleton({ className }: { className?: string }) {
  return (
    <section
      id="konfigurator"
      className={className ?? "section-anchor bg-warm-white"}
    >
      <div className="container-site">
        <div className="h-96 animate-pulse rounded-[2px] border border-border-light bg-paper" />
      </div>
    </section>
  );
}

const InquiryConfigurator = dynamic(
  () =>
    import("./InquiryConfigurator").then((m) => m.InquiryConfigurator),
  {
    loading: () => <ConfiguratorSkeleton />,
    ssr: false,
  },
);

function InquiryConfiguratorWithKey(props: Props) {
  const searchParams = useSearchParams();
  const typ = searchParams.get("typ") ?? "default";
  const space =
    searchParams.get("space") ?? searchParams.get("strefa") ?? "default";
  return <InquiryConfigurator key={`${typ}-${space}`} {...props} />;
}

export function InquiryConfiguratorLazy(props: Props) {
  return (
    <Suspense fallback={<ConfiguratorSkeleton className={props.className} />}>
      <InquiryConfiguratorWithKey {...props} />
    </Suspense>
  );
}
