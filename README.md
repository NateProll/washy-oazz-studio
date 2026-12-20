# Washy Oazz Studio – Android build 0.1.0

Mobilní offline-first ovládací panel pro český analog horror kanál.

## Co funguje
- ukládání názvu epizody a scénáře do localStorage
- checklist produkce
- export a import zálohy JSON
- kopírování kontextu pro nové okno ChatGPT nebo Claude
- základní PWA/offline cache

## Co zatím nefunguje (záměrně)
- AI generování videa
- AI voiceover
- automatické publikování na YouTube
- automatické otevírání nových oken nebo nekonečné běžení na pozadí

## Nasazení
1. Nahraj obsah repozitáře do veřejného GitHub repozitáře.
2. V Settings → Pages zvol Deploy from a branch, branch `main`, folder `/ (root)`.
3. Otevři v Android Chrome URL GitHub Pages.
4. V menu Chrome zvol „Přidat na plochu“ / „Instalovat aplikaci“.

## Důležité
GitHub Pages je veřejný hosting. Do repozitáře nikdy nevkládej API klíče, hesla, OAuth tokeny ani soukromé soubory.
Paměť v této verzi zůstává v úložišti prohlížeče. Pravidelně exportuj JSON zálohu.
