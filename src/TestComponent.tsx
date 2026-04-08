import React, { Activity, Suspense } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import { BrokenComponent } from "./BrokenComponent";

export function TestComponent() {
  return (
    // <Suspense>
    <Activity>
      <ErrorBoundary fallback={<p>Error caught by boundary</p>}>
        <BrokenComponent />
      </ErrorBoundary>
    </Activity>
    // </Suspense>
  );
}
