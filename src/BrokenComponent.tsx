export function BrokenComponent() {
  throw new Error("Error intentionally thrown by BrokenComponent");
  return (
    <p>The cow jumped over the moon.</p>
  );
}
