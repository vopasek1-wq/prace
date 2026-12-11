# Řezání trubek na míru

Kalkulačka pro řezání lešenářských trubek (ocel Ø 48,3 × 4,05 mm, hliník Ø 48,3 × 4,00 mm) z originální délky
6000 mm s prořezem 3 mm a tolerancí ±5 mm. Je to jediný soubor `index.html` v této složce: stačí ho otevřít
v prohlížeči, nic se neinstaluje a funguje i bez internetu (písmo Open Sans je vložené do souboru).

## Použití

* Zadáš počet kusů a délku (v milimetrech), případně vložíš celý seznam z textu (např. `10 × 3740`). Materiál: ocel nebo hliník.
* Kalkulačka rozloží kusy na co nejmenší počet trubek, seskupí stejné nářezy a ukáže pruh každé trubky v měřítku
  6000 mm (pravítko v metrech, polohy prořezů, odřezek šrafovaně) a přehled délek.
* Barva kusu je v pruhu i v přehledu délek stejná. Barev je 20, u delšího seznamu se přidají odstíny.
* Počet řezů celkem: řezy mezi kusy a poslední řez, kterým se oddělí odřezek (trubka spotřebovaná přesně bez
  zbytku ho nemá). V kopii plánu je i rozpis na jednotlivé trubky.
* Přepínač **Jednotky délky** (mm / cm): délky se zadávají i zobrazují ve zvolené jednotce, už zadané hodnoty se
  převedou. Počítá se vždy v milimetrech, odkaz pro sdílení je také v milimetrech. Volba se pamatuje v prohlížeči.
* Štítek „Nejmenší možný počet trubek (ověřeno)“ se ukáže, když řešič dokázal, že méně trubek být nemůže.
* Tlačítko **Vytisknout zadání** na konci levého panelu vytiskne jen zadání (materiál, jednotky a vyplněné
  délky) bez nadpisu, výkresu a výsledků. Tlačítko **Vytisknout** u výsledků tiskne plán řezání.
* Pole **Materiál** odkazuje na stránku produktu na movitech.cz.
* **Stáhnout PDF** a **Stáhnout Word** uloží soubor `.pdf` nebo `.docx` (vytváří se přímo v prohlížeči, bez knihoven)
  se stejným vzhledem: oddíly Množství (v interní verzi místo něj Cena) a Přehled délek, ohraničené tabulky a zvýrazněné
  řádky Celkem. V interní verzi má hlavičku s logem MOVITECH a v přehledu délek hmotnost. PDF se kreslí do canvasu
  (písmo Open Sans je vložené ve stránce) a stránky se vloží jako obrázky. Soubor má v názvu datum.
* **Řezací plán** vytiskne jen přehled délek, jednotlivé trubky a seznam odřezků.
* Zadání se pamatuje v prohlížeči. Výsledek jde zkopírovat, stáhnout jako PDF nebo Word, vytisknout nebo sdílet
  odkazem se zadáním (`#ocel-3740x10-2465x12`, desetinná tečka je `p`). Tisk, stahování souborů a odkaz jsou jen ve
  stránce otevřené samostatně, ne ve vloženém náhledu.
* Vzhled odpovídá webu movitech.cz (listopad 2026), aby do něj stránka zapadla: jen světlý režim, bez tmavého.
* Ovládání z klávesnice a čtečky obrazovky (ověřeno nástrojem axe).

## Jak se počítá

Prořez 3 mm se počítá u každého řezu včetně řezu před zbytkem trubky. Rozložení hledá heuristika (knapsack,
First Fit Decreasing, náhodná pořadí); u menších zadání ho úplné prohledávání ověří jako optimum.

## Testy

Řešič je přímo v `index.html`; testy si ho z něj vyříznou a spustí (Node.js 22+, bez závislostí):

```
node --test "kalkulacka-trubek/test/*.test.js"
```

Testy kontrolují známé příklady, že je každý kus umístěný právě jednou a žádná trubka není přeplněná, a u malých
zadání porovnávají výsledek s přesným minimem. Spouští je i GitHub Actions (`tests-kalkulacka-trubek.yml`).

## Zveřejnění na GitHub Pages

Workflow `.github/workflows/pages-kalkulacka-trubek.yml` nahraje na Pages jen tuto stránku. Jednorázově je potřeba
v *Settings → Pages* nastavit **Source: GitHub Actions**. Adresa: `https://<uživatel>.github.io/prace/kalkulacka-trubek/`.

## Firemní verze s cenou řezání

`firma/index.html` je stejná kalkulačka pro interní použití (na GitHub Pages `…/kalkulacka-trubek/firma/`).
Navíc má na jednom řádku pole **Cena za 1 řez** (předvyplněno 30 Kč) a **Cena za 1 ks trubky** (prázdné =
nepočítá se); obě se dají přepsat a pamatují se v prohlížeči. Ve výsledku je **Cena za řezy celkem** (počet řezů
× cena za řez), a když je zadaná cena trubky, také **Cena za trubky celkem** a **Cena celkem**. Ceny jsou i v kopii
plánu a v souborech PDF a Word.
Pole **Poznámka** (např. zákazník) a **Historie výpočtů** v levém panelu: po každém kliknutí na Vypočítat se uloží
záznam (datum, materiál, kusy, trubky, cena, poznámka), drží se posledních 10 a stejné zadání se jen aktualizuje a posune
nahoru. Historie je jen v tomto prohlížeči (localStorage), jde v ní hledat podle poznámky, záznam se jedním kliknutím
otevře a přepočítá, jednotlivé záznamy i celá historie jdou smazat. Netiskne se.

Pole **Min. použitelný odřezek** (výchozí 500 mm, ukládá se v prohlížeči; prázdné nebo 0 = nerozlišuje se): kratší
odřezky se označí jako **odpad**. Přehled ukáže počet a délku použitelných odřezků a odpadu, u trubek se místo
„Odřezek“ píše „Odpad“ a v řezacím plánu má tabulka odřezků sloupec Použití. Na výpočet počtu trubek nemá vliv.
Tlačítko „Vytisknout zadání“ v interní verzi není. Stránka má štítek „Interní verze“ a vyhledávače ji neindexují. Zákaznická verze cenu neukazuje.

Ručně se upravuje jen `index.html`; firemní verze se z ní vytvoří příkazem

```
node kalkulacka-trubek/make-firma.js
```

Test i nasazení na Pages hlídají, že je `firma/index.html` aktuální.
