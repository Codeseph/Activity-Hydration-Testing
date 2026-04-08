export function BrokenComponent() {
  throw new Error("Render error");
  return (
    <></>
  );
}
