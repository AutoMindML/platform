/** Size of a dataset, in rows, columns and storage. */
export type DatasetBasicInfo = {
  rows: number;
  cols: number;
  size: number;
  size_unit: string;
};

/** Rows of a table, each as a record from the column name to the value. */
export type DatasetTable<T = unknown> = Record<string, T>[];
