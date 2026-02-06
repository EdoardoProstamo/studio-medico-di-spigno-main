import { SITE_INFO } from "@/config/theme";

export default function Privacy() {
  return (
    <main>
      <section className="bg-primary py-16 md:py-20">
        <div className="section-container text-center">
          <h1 className="font-heading text-3xl md:text-4xl text-primary-foreground">
            Informativa sulla Privacy
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <div className="prose prose-sm max-w-none text-foreground space-y-6">
            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Titolare del trattamento</h2>
              <p className="text-muted-foreground leading-relaxed">
                Il titolare del trattamento dei dati è {SITE_INFO.name}, con sede in {SITE_INFO.address}.
                Telefono: {SITE_INFO.phoneDisplay}. P.IVA: {SITE_INFO.piva}.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Tipologie di dati raccolti</h2>
              <p className="text-muted-foreground leading-relaxed">
                Il presente sito web non raccoglie dati personali degli utenti. Non sono presenti form di contatto,
                sistemi di tracciamento, cookie di profilazione o strumenti di analisi del traffico. La navigazione
                avviene in forma completamente anonima.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Dati di navigazione</h2>
              <p className="text-muted-foreground leading-relaxed">
                I sistemi informatici preposti al funzionamento del sito web acquisiscono, nel corso del loro
                normale esercizio, alcuni dati la cui trasmissione è implicita nell'uso dei protocolli di
                comunicazione Internet. Questi dati non sono raccolti per essere associati a interessati
                identificati e vengono utilizzati al solo fine di garantire il corretto funzionamento del sito.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Diritti dell'interessato</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ai sensi degli articoli 15-22 del Regolamento UE 2016/679 (GDPR), l'interessato ha il diritto
                di accesso, rettifica, cancellazione, limitazione del trattamento, portabilità dei dati e
                opposizione al trattamento. Per esercitare tali diritti è possibile contattare il titolare del
                trattamento ai recapiti sopra indicati.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Modifiche alla presente informativa</h2>
              <p className="text-muted-foreground leading-relaxed">
                Il titolare si riserva il diritto di apportare modifiche alla presente informativa in qualsiasi
                momento, dandone pubblicità agli utenti su questa pagina. Si prega di consultare periodicamente
                questa pagina per verificare eventuali aggiornamenti.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
