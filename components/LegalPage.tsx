export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="pt-[4.5rem]">
      <header className="bg-mist">
        <div className="container-x max-w-3xl py-12 sm:py-16">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-muted">Dernière mise à jour : {updated}</p>
        </div>
      </header>
      <div className="container-x max-w-3xl py-12 sm:py-16">
        <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Modèle à compléter et à faire valider par Eduguide avant la mise en ligne (champs entre crochets).
        </div>
        <div className="prose-article">{children}</div>
      </div>
    </div>
  );
}
