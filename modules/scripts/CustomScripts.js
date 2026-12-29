"use client";

import { useState } from "react";
import Script from "next/script";

// The theme scripts depend on each other: main needs the vendor plugins,
// and the plugins need jQuery. Load them one after another, after hydration,
// so none of them holds up the first paint. Each .min.js is a terser build
// of the file with the same name (see README).
const CustomScripts = () => {
  const [step, setStep] = useState(0);

  return (
    <>
      <Script
        src="/js/jquery.min.js"
        strategy="afterInteractive"
        onLoad={() => setStep((s) => Math.max(s, 1))}
      />
      {step >= 1 ? (
        <Script
          src="/js/vendors.bundle.min.js"
          strategy="afterInteractive"
          onLoad={() => setStep((s) => Math.max(s, 2))}
        />
      ) : null}
      {step >= 2 ? (
        <Script src="/js/main.min.js" strategy="afterInteractive" />
      ) : null}
    </>
  );
};

export default CustomScripts;
