# Partie

17 her pro víc hráčů na Android. Tady leží poslední verze, ze které se hra sama aktualizuje.

**[Stáhnout Partii 2.3](https://github.com/matykakh/sklarna-aktualizace/raw/main/partie/Partie-2.3.apk)** (Android 7 a novější, 1729 kB)

Novinky:
- Celá hra je přepsaná do čistého Androidu a neběží už ve WebView. Vypadá stejně a má stejná pravidla.
- Přezdívka, statistiky a oblíbené hry se převezmou samy.
- Odveta na jednom telefonu už se nezasekne.
- Při hledání hry jsou výsledky vidět i s klávesnicí.

`partie.cjs` je online část. Server si ji stahuje sám do pěti minut po nahrání, stará se o to blok „Partie" na konci `sklarna.cjs`. `slova-1.bin` je slovník pro Bombu, vyrobený z [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (OpenSubtitles), licence CC BY-SA 4.0. V appce je běhová část [Mozilla Rhino 1.7.13](https://github.com/mozilla/rhino/tree/Rhino1_7_13_Release) (MPL 2.0) a písmo Baloo 2 (OFL 1.1).
