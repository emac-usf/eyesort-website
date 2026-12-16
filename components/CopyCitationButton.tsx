"use client";

import { useState } from "react";
import { CITATION } from "@/lib/site";

export function CopyCitationButton() {
  const [status, setStatus] = useState("");

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(`${CITATION.text} ${CITATION.doiUrl}`);
      setStatus("Citation copied.");
    } catch {
      setStatus("Couldn’t copy automatically. Select and copy the citation above.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <button
        type="button"
        onClick={copyCitation}
        className="cursor-pointer rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-sky-700"
      >
        Copy citation
      </button>
      <span role="status" className="text-sm text-slate-700">
        {status}
      </span>
    </div>
  );
}
