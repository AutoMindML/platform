import { KeyboardEventHandler } from "react";

/** Key handler that stops the Enter key from submitting a form. */
export const disableEnterAction: KeyboardEventHandler<HTMLFormElement> = (
  e,
) => {
  if (e.key === "Enter") {
    e.preventDefault();
  }
};
