# Recepten-oefenproject

Klein project om te oefenen voor het praktijkexamen Code & Data.
zin aanpas

## Starten

Je hebt Node 22 of nieuwer nodig. Controleer met `node -v`.

```
npm install
npm run dev
```

Open daarna http://localhost:3000 in je browser.

`npm run dev` doet drie dingen: nieuwe migrations uitvoeren, seeds uitvoeren, de server starten.

## Een migration maken

1. Stop eerst de server met Ctrl+C.
2. Maak het bestand:

```
npm run migrate:make createReviewsTable
```

3. Vul `up` en `down` in en sla op.
4. Start opnieuw met `npm run dev`.

Als de server blijft draaien, kan hij je lege migration al uitvoeren. Dan gebeurt er later niets meer.

Toch een fout in je nieuwe migration? Stop de server, doe `npm run migrate:rollback`, pas het bestand aan en start opnieuw.

Naar een andere branch gegaan en krijg je de fout `migration directory is corrupt`? Je database kent dan een migration die op deze branch niet bestaat. Verwijder ook dan de database, zoals hieronder.

Helemaal vast? Stop de server, verwijder `database/data/database.sqlite` en start opnieuw. Alles wordt dan opnieuw gemaakt.

## TypeScript controleren

```
npm run check
```

## Waar staat wat?

| Map of bestand | Inhoud |
| --- | --- |
| `database/migrations` | structuur van de tabellen |
| `database/seeds` | startdata, draait bij elke start |
| `src/routes.ts` | alle endpoints |
| `public/recipe.ts` | class voor een recept |
| `public/script.ts` | fetch, knoppen, lijst tonen |
| `tickets` | de oefentickets |

Pas nooit iets aan in `public/dist`. Die map wordt automatisch gemaakt.

## Oplossingen bekijken

Elke oplossing staat op een eigen branch. Commit eerst je eigen werk. Daarna:

```
git diff develop oplossing/ticket-1
```

Druk op `q` om te stoppen. Ook `oplossing/ticket-2` en `oplossing/ticket-3` bestaan.
