import { useEffect } from "react";

export function InputSelectionFix() {
  useEffect(() => {
    const handleMouseDown = (e) => {
      const el = e.target;

      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        // prevents the browser from doing select all on focus
        if (document.activeElement !== el) {
          window.getSelection()?.removeAllRanges?.();
        }
      }
    };

    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, []);

  return null;
}
