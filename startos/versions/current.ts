import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.5.0:0',
  releaseNotes: {
    en_US:
      'New trades move to the updated federations while older trades remain claimable, closed federations clearly show the date they closed, the currency picker describes each currency, and wallet, bridge, and settlement checks are tightened.',
    es_ES:
      'Las nuevas operaciones pasan a las federaciones actualizadas mientras las anteriores siguen siendo reclamables, las federaciones cerradas muestran claramente la fecha de cierre, el selector de divisas describe cada moneda y se refuerzan las comprobaciones del monedero, del puente y de liquidación.',
    de_DE:
      'Neue Trades wechseln zu den aktualisierten Föderationen, während ältere Trades weiter abrufbar bleiben, geschlossene Föderationen ihr Abschlussdatum klar anzeigen, die Währungsauswahl jede Währung beschreibt und Prüfungen für Wallet, Bridge und Abwicklung verschärft wurden.',
    pl_PL:
      'Nowe transakcje przechodzą na zaktualizowane federacje, podczas gdy starsze nadal można odebrać, zamknięte federacje wyraźnie pokazują datę zamknięcia, wybór waluty opisuje każdą walutę, a kontrole portfela, mostu i rozliczeń zostały zaostrzone.',
    fr_FR:
      'Les nouveaux échanges utilisent les fédérations mises à jour tandis que les anciens restent récupérables, les fédérations fermées affichent clairement leur date de fermeture, le sélecteur de devises décrit chaque monnaie et les vérifications du portefeuille, du pont et du règlement sont renforcées.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
