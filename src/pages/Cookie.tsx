import { SITE_INFO } from "@/config/theme";

export default function Cookie() {
  return (
    <main>
      <section className="bg-primary py-16 md:py-20">
        <div className="section-container text-center">
          <h1 className="font-heading text-3xl md:text-4xl text-primary-foreground">
            Informativa sui Cookie
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <div className="prose prose-sm max-w-none text-foreground space-y-6">
            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Cosa sono i cookie</h2>
              <p className="text-muted-foreground leading-relaxed">
                I cookie sono piccoli file di testo che i siti web visitati inviano al terminale dell'utente,
                dove vengono memorizzati per poi essere ritrasmessi al sito alla visita successiva.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Cookie utilizzati da questo sito</h2>
              <p className="text-muted-foreground leading-relaxed">
                Il presente sito web utilizza esclusivamente cookie tecnici necessari al corretto funzionamento
                delle pagine. Non vengono utilizzati cookie di profilazione, cookie analitici di terze parti,
                né cookie pubblicitari di alcun tipo.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Cookie tecnici</h2>
              <p className="text-muted-foreground leading-relaxed">
                I cookie tecnici sono quelli necessari per il corretto funzionamento del sito e per la fruizione
                dei contenuti. Non richiedono il consenso dell'utente in quanto indispensabili per
                l'erogazione del servizio.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Come disabilitare i cookie</h2>
              <p className="text-muted-foreground leading-relaxed">
                È possibile disabilitare i cookie direttamente dal proprio browser. Si precisa che la
                disabilitazione dei cookie tecnici potrebbe compromettere la corretta navigazione del sito.
                Per informazioni su come gestire i cookie nel proprio browser, consultare la sezione "Aiuto"
                o "Impostazioni" del browser utilizzato.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl text-foreground mb-2">Titolare del trattamento</h2>
              <p className="text-muted-foreground leading-relaxed">
                {SITE_INFO.name}, {SITE_INFO.address}. Telefono: {SITE_INFO.phoneDisplay}. P.IVA: {SITE_INFO.piva}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
