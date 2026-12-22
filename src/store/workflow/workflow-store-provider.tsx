"use client";

import { createZustandStore } from "../adapter/next";
import { createWorkflowStore } from "./workflow-store";

const [
  /** Provides one workflow store to its children. */
  WorkflowStoreProvider,
  /** Reads the workflow store of the nearest {@link WorkflowStoreProvider}. */
  useWorkflowStore,
] = createZustandStore(
  createWorkflowStore,
);

export { useWorkflowStore, WorkflowStoreProvider };
