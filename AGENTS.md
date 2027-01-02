# AGENTS.md — Notis

Citește acest fișier înainte de orice modificare și respectă-l. Dacă o cerere intră în conflict cu el, oprește-te și întreabă.

## Ce e aplicația

Notis: notițe, liste și memento-uri. Stack: HTML, CSS și JavaScript simplu, fără framework. index.html e punctul de intrare și încarcă scripturile din js/ în ordinea din el. Rulează ca pagină web și în WebView pe Android.

Pachetul Android (repo-ul notis-android) deschide adresa github.io a acestui repo. Deci revenirea la un APK vechi nu schimbă codul web. Revenirea se face în repo-ul acesta.

## Ce trebuie știut despre cod

- Scripturile partajează aceeași scope globală. Două funcții cu același nume se suprascriu fără nicio eroare, iar cea încărcată ultima câștigă. Asta explică probabil multe regresii.
- Fișierele cu număr de versiune (js/v223.js, v224, v231, v278) și blocul v104 din index.html sunt straturi peste cod vechi. Nu crea fișiere noi cu număr de versiune. Codul nou intră în fișierul care deține funcția.
- Protecție ecran are acum două surse: blocul v104 din index.html (moneda) și js/core.js (temporizatorul). Asta încalcă regula 3.
- sw.js e, aproape sigur, un service worker. Poate servi fișiere vechi din cache. Înainte să judeci o reparație pe telefon, verifică versiunea afișată în Settings. Dacă nu s-a schimbat, probabil e cache-ul, nu codul.

## Regulile

1. **Nicio funcție care merge nu se strică.** Fiecare setare și ecran are un test automat. Dacă un test care trecea acum pică, nu intră nimic până nu e reparat.
2. **Un bug, o schimbare.** Pornește din ultimul cod din repo, nu dintr-o copie din conversație. Înainte de cod, scrie lista fișierelor pe care le atingi și motivul. Dacă apare un fișier în plus, dacă atingi o componentă comună sau dacă schimbarea trebuie să ajungă și în notis-android, oprește-te și întreabă.
3. **Reparăm la sursă.** O funcție e definită într-un singur fișier. Un buton, un rând de setare sau un checkbox e definit o singură dată și refolosit. Nu copia logica în ecrane.
4. **Ordinea e fixă.** Test care pică, fix, toate testele verzi, commit. Dacă ceva bun se strică, faci revert. Nu repara peste fix.
5. **Stilul e într-un singur loc.** Fonturile, culorile și spațierile sunt variabile într-un fișier de teme. Text subțire și mai mare, fără bold în aplicație. Fiecare culoare are un sens fix, scris în fișierul de teme.
6. **Acțiunile distructive cer confirmare.** Ștergere, reset sau dezactivare: confirmare explicită și feedback vizibil după acțiune.
7. **Publicăm doar după „OK pe telefon”.** Vizualul se verifică întâi pe o pagină de test, cu screenshot. Pe main ajunge doar după ce utilizatorul scrie „OK pe telefon”.

## Cuvinte cu sens fix

- „OK pe telefon” înseamnă aprobarea utilizatorului după verificarea pe telefon, cu versiunea afișată în Settings. Singura aprobare care contează.
- „merge” înseamnă doar comanda git merge. Nu e aprobare.
- „STOP” înseamnă oprire imediată, fără nicio modificare în plus.

## Teste

- Framework: Playwright. Configurarea: package.json cu @playwright/test; playwright.config.js cu webServer pe http://localhost:8080 (de exemplu python3 -m http.server 8080), viewport 390×844 și serviceWorkers: 'block', ca testele să ruleze pe fișierele curente, nu pe cache.
- Un test de fum: deschide index.html și verifică zero erori JavaScript la încărcare.
- Un test per setare și per ecran din INVENTAR.md. Acoperă setările, salvarea și ecranele principale.
- Nu schimba un test ca să treacă. Dacă un test pare greșit, spune de ce și întreabă înainte.
- Bug-urile deschise se scriu ca test.fail(). Dacă un test.fail() trece, scoți test.fail() în același commit cu fixul.

## Prima sarcină

Fără să modifici nicio funcționalitate:

1. Configurează Playwright, conform secțiunii Teste.
2. Creează INVENTAR.md cu:
   - fiecare ecran, setare și funcție, comportamentul așteptat și fișierul în care trăiește;
   - funcțiile definite în mai multe fișiere, cu fișierele și ordinea de încărcare din index.html;
   - strategia de cache din sw.js și numele cache-ului;
   - unde e fiecare parte din Protecție ecran.
3. Scrie teste pentru ce merge acum.
4. Rulează testele pe starea curentă și raportează rezultatul.
5. Abia după asta începem bug-urile, unul câte unul. Prima reparație e Protecție ecran, cu o singură sursă.

## Module

- O funcție e definită într-un singur fișier. Nu reorganiza codul existent fără acord. Reorganizarea e sarcină separată, după ce testele trec.
- Fiecare funcție nouă sau reparată stă în fișierul ei, nu în fișierul altei funcții.
- Versiunile sunt tag-uri sau branch-uri git, nu numere în numele fișierelor.

## Backup și revenire

- Înainte de fiecare sesiune: backup la starea curentă, ca branch sau tag git, de forma backup-AAAA-LL-ZZ.
- Un branch de backup nu primește commit-uri și trebuie să existe pe GitHub, nu doar local.
- Nu șterge tag-uri, branch-uri sau releases. Nu folosi git push --force pe main.
- Revenirea se face cu revert sau cu un tag ori branch de backup, niciodată prin ștergerea istoricului.

## Raport la finalul fiecărei sesiuni

- Fișierele atinse, cu motivul.
- Testele rulate și rezultatul, copiat, nu rezumat.
- Ce nu ai putut verifica. Dacă nu poți rula testele, spune asta și nu scrie „gata”.
- Ce rămâne deschis.

## Când un bug e gata

Doar când testul lui trece, toate celelalte teste trec și utilizatorul scrie „OK pe telefon”.

## Bug-uri și sarcini deschise

Reparat și verificat pe telefon, V. 788: butoanele de minute, selecția de durată și viteză, viteza vizibilă, reactivarea protecției, checkbox-ul „Afișează sfaturi” pe același rând, confirmarea la „Resetează sfaturile”, ștergerea cu confirmare.

Reparat, V. 789–V. 790: butoanele de durată și viteză nu mai dispar la atingere, nici panoul din jur.
Reparat, V. 792: moneda de protecție pe fundal luminos, în tema luminoasă.
Reparat, V. 793: fundalul monedei pe toate temele luminoase și versiunea unificată (NOTIS_SHELL, NOTIS_WEB_REL, V., VERSION identice).
Reparat, V. 794: dialogul PIN al seifului, cercurile centrate fără suprapunere peste avertisment (regula [class*=dots] prindea și .pindots).
Reparat, V. 795: contrastul monedei pe temele luminoase, text și pilule închise la culoare (clasa nsLight după luminanța fundalului, în overlay()).
Reparat, V. 796: nsLight se pune după fundalul real al overlay-ului, nu al corpului (varianta boot.js cu fundal închis rămâne cu text deschis).
Reparat, V. 797: viteza de rotire a monedei se pune în overlay() după setare (lenta 8s implicit), nu rămâne 1.5s din CSS.
Reparat, V. 798: protecția nu mai pornește la revenirea din fundal; timpul din fundal nu contează, doar minutele setate cu ecranul deschis.
V. 798: tabul Magazine redenumit Carduri (doar numele; blocarea cu PIN/amprentă rămâne).

Deschis:
- Selecția vizibilă slabă la teme, imagine de fundal, viteză și taburi: doar contur și strălucire, același fundal și text între selectat și neselectat.
- Moneda de protecție: al doilea creator din js/boot.js (.nsOv, fundal fix întunecat) poate înlocui varianta luminoasă din js/core.js pe temele luminoase; test test.fail() pe branch-ul fix-moneda-fundal-794.

De verificat:
- Afișarea versiunii: eticheta V. e pe ecranul principal, doar pe telefonul creatorului. Commit-ul nu apare încă.

## Comunicare

- O temă per conversație. Dacă apare altceva, spune-o și propune o conversație nouă.
- Textul de copiat (comenzi, cod, mesaje) apare separat, în bloc propriu.
- Fișiere individuale, nu ZIP.
