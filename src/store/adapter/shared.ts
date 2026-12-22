/** Adds a function that merges a partial state into the store. */
export type WithSetState<T> = T & {
  /** Merges `newState` into the state. */
  setState: (newState: Partial<T>) => void;
};
