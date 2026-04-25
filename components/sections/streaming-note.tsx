export function StreamingNote() {
  return (
    <section className="panel-soft rounded-[1.8rem] px-6 py-6">
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-orange-200/70">Regle essentielle</p>
      <p className="mt-3 text-lg font-semibold text-white">
        L'ecoute est gratuite sur NgowaMix. Le telechargement est reserve aux membres Premium.
      </p>
      <p className="mt-3 text-sm leading-7 text-stone-300">
        Cette logique est appliquee dans l'interface, sur les appels API et dans la structure
        backend prevue pour brancher la verification d'abonnement actif avant tout telechargement.
      </p>
    </section>
  );
}
