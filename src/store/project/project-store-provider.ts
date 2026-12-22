"use client";

import { createProjectStore } from "./project-store";
import { createZustandStore } from "../adapter/next";

const [
  /** Provides one project store to its children. */
  ProjectStoreProvider,
  /** Reads the project store of the nearest {@link ProjectStoreProvider}. */
  useProjectStore,
] = createZustandStore(
  createProjectStore,
);

export { ProjectStoreProvider, useProjectStore };
