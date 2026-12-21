# Washy Oazz Studio – build 0.2.0

Mobilní PWA studio pro český analog horror kanál. Funguje na Androidu i počítači a základní pracovní data ukládá lokálně v prohlížeči.

## Funkce
- lokální návrh českého scénáře podle nápadu (bez API a bez kreditů)
- editace názvu, nápadu, atmosféry a formátu epizody
- rozdělení scénáře na plán záběrů a vlastní poznámky k obrazu
- přehrání voiceover textu pomocí hlasu dostupného v zařízení/prohlížeči
- checklist produkce
- export produkčních podkladů do TXT
- export/import zálohy JSON
- automatické lokální ukládání a offline PWA cache

## Co tato verze nedělá
- negeneruje hotové AI video ani obrazové klipy
- neukládá hlasové čtení jako audio soubor
- sama nenahrává ani nepublikuje na YouTube

Pro skutečné AI video a cloudový voiceover je potřeba napojit externí službu přes bezpečný backend. API klíče nesmí být vložené do veřejného frontendového repozitáře. Některé služby účtují kredity.

## Nasazení
1. V GitHubu otevři Settings → Pages.
2. Zvol Deploy from a branch, branch `main`, folder `/(root)`.
3. Otevři publikovanou adresu na Androidu v Chrome.
4. V menu Chrome zvol „Přidat na plochu“ nebo „Instalovat aplikaci“.

## Data a soukromí
Scénáře a checklist se ukládají do localStorage daného prohlížeče. Nejsou automaticky synchronizovány mezi zařízeními. Používej export JSON jako zálohu.

## Android video export (v0.3)
The studio can render a simple analog-horror video locally in a modern Android browser using Canvas and MediaRecorder. The export is WebM, with generated ambient audio and on-screen scene text. No server, API key, or paid credits are required. The browser must remain open during rendering. Device speech synthesis is preview-only and is not mixed into the exported video.
