# Diamonolog

En taltimer för jämnare samtal. Lägg telefonen mitt på bordet: den övre halvan är vänd mot den som sitter mittemot. 2–8 personer.

## Fritt samtal

- Din tid räknar ner när du pratar och upp när någon annan pratar. 5 minuter var från start, ställbart från 10 sekunder i steg om 5
- Tiden börjar när man själv trycker på sitt namn eller fält. **Klar** stoppar klockan

## Talvarv

- Ordet går medurs runt bordet, varv efter varv. Den som trycker först börjar
- Varje tur har en minsta och en längsta tid. **Klar** går att trycka på först efter minsta tiden, och vid maxtiden går turen vidare
- **Be om ordet** i mitten ger en replik när talaren är färdig. Högst 2 per person tills tiden nollställs

## Tankepaus

Fryser allas tid i högst 20 sekunder. Ordet är låst under tiden, sedan går talarens tid igen.

## Installera

Öppna https://paokarlsson.github.io/diamonolog/ och välj **Installera appen** i menyn. På iPhone och iPad: Dela, sedan Lägg till på hemskärmen. Appen fungerar utan nät.

## Teknik

Namn och tider sparas bara i den egna webbläsaren. Appen är `public/index.html`, utan byggsteg. `sw.js` sköter offlinestödet, och en ny fil som ska finnas utan nät läggs till i listan där. Typsnittet Rubik ligger i `public/fonts` (SIL Open Font License). Varje push till `main` publiceras på GitHub Pages via `.github/workflows/pages.yml`.
