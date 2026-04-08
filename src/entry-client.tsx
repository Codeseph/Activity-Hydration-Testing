import { hydrateRoot } from "react-dom/client";
import { TestComponent } from "./TestComponent";

hydrateRoot(document.getElementById("root")!, <TestComponent />);
