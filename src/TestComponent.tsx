import { Activity } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import { BrokenComponent } from "./BrokenComponent";

export function TestComponent() {
  return (
    // When `Activity` is used with `mode="hidden"` or `mode=undefined` the page freezes during hydration
    <Activity>
      <ErrorBoundary fallback={<p>ErrorBoundary fallback content</p>}>
        <BrokenComponent />
      </ErrorBoundary>
    </Activity>
  );
}
