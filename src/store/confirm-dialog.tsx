import { create } from "zustand";

type ConfirmDialogStoreProps = {
  title?: string;
  children?: string;
  open: boolean;
  onClose?: () => void;
  onConfirm?: () => void;
};

type ConfirmDialogStorePropsWithSetState = {
  setState: (v: ConfirmDialogStoreProps) => void
} & ConfirmDialogStoreProps

/**
 * Store of the shared confirmation dialog. `setState` sets its text and its
 * callbacks, and opens or closes it.
 */
export const useConfirmDialogStore = create<ConfirmDialogStorePropsWithSetState>()((
  set,
) => ({
  title: "",
  children: "",
  open: false,
  onConfirm() {
  },
  onClose() {
  },
  setState(v) {
    set(v);
  },
}));
