/**
 * Fields that the list, the card and the dialogs show for any item, such as a
 * project, a dataset or a model.
 */
export type BasicItemInfo = {
  id: number;
  type?: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  status?: string;
};

/** Status values that the lists show as successful. */
export const checkStatus = ["complete", "active"];
/** Status values that the lists show as failed. */
export const errorStatus = ["error", "inactive"];
/** Status values that the lists show as in progress. */
export const progressStatus = ["generating", "training"];
