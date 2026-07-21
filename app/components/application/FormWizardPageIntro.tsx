/** SSR başlık — StepFormWizard Suspense fallback / client öncesi SEO ve erişilebilirlik */
export function FormWizardPageIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="mx-auto max-w-2xl px-4 pt-10 sm:px-6 lg:max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] lg:text-3xl dark:text-slate-50">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
    </header>
  );
}
