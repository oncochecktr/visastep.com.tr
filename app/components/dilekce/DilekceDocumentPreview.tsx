import { letterLangDisplayName, type LetterDocument } from "@/dilekceler/generator";

type Props = {
  documents: LetterDocument[];
  emptyMessage: string;
  langDividerLabel?: string;
  ownLetterheadHint?: string;
};

export function DilekceDocumentPreview({
  documents,
  emptyMessage,
  langDividerLabel = "* * *",
  ownLetterheadHint,
}: Props) {
  if (documents.length === 0) {
    return (
      <p className="py-24 text-center font-sans text-sm text-slate-400">{emptyMessage}</p>
    );
  }

  return (
    <div className="space-y-8">
      {documents.map((doc, index) => (
        <div key={`${doc.lang}-${index}`}>
          {index > 0 ? (
            <div className="relative my-8 border-t border-dashed border-slate-300 dark:border-slate-600">
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-white px-3 font-sans text-xs text-slate-400 dark:bg-slate-950">
                {langDividerLabel}
              </span>
            </div>
          ) : null}
          {documents.length > 1 ? (
            <p className="mb-4 border-b border-slate-200 pb-2 font-sans text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:border-slate-700">
              {letterLangDisplayName(doc.lang)}
            </p>
          ) : null}
          <SingleLetter doc={doc} ownLetterheadHint={ownLetterheadHint} />
        </div>
      ))}
    </div>
  );
}

function SingleLetter({ doc, ownLetterheadHint }: { doc: LetterDocument; ownLetterheadHint?: string }) {
  return (
    <article
      className={`font-serif text-[13.5px] leading-[1.7] text-slate-900 dark:text-slate-100 ${
        doc.ownLetterheadPaper ? "dilekce-own-letterhead-paper" : ""
      }`}
    >
      {doc.letterhead ? (
        <header className="mb-7 border-b-2 border-sky-600 pb-4 dark:border-sky-500">
          <p className="text-lg font-bold tracking-tight text-navy-900 dark:text-slate-50">
            {doc.letterhead.company}
          </p>
          <p className="mt-1 font-sans text-[11.5px] text-slate-500 dark:text-slate-400">{doc.letterhead.info}</p>
        </header>
      ) : doc.ownLetterheadPaper ? (
        <div
          className="dilekce-letterhead-placeholder mb-7 flex min-h-[72px] items-end rounded-md border border-dashed border-slate-300 bg-slate-50/80 px-3 pb-3 dark:border-slate-600 dark:bg-slate-900/40"
          aria-hidden
        >
          <p className="font-sans text-[11px] leading-snug text-slate-400 dark:text-slate-500">
            {ownLetterheadHint ??
              "Antetli kağıt alanı — yazdırırken şirket logosu ve üst bilginiz burada görünür; bu kutu çıkmaz."}
          </p>
        </div>
      ) : null}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-start">
        <address className="not-italic whitespace-pre-line text-[13px] leading-relaxed">{doc.toLines.join("\n")}</address>
        <p className="text-right text-[13px] sm:pt-0">{doc.date}</p>
      </div>

      <p className="mb-4">{doc.salutation}</p>

      <div className="mb-7 space-y-3 text-justify">
        {doc.paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>

      <p className="mb-6">{doc.closing}</p>

      <footer className="space-y-1">
        <div className="mb-2 h-px w-[200px] bg-slate-800 dark:bg-slate-300" />
        <p className="font-bold">{doc.signerName}</p>
        {doc.signerPosition ? (
          <p className="text-[12.5px] text-slate-600 dark:text-slate-400">{doc.signerPosition}</p>
        ) : null}
        {doc.contactLines.map((line) => (
          <p key={line} className="text-[12.5px] text-slate-600 dark:text-slate-400">
            {line}
          </p>
        ))}
      </footer>
    </article>
  );
}
