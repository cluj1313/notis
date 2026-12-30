# AGENTS.md — Notis

Citește acest fișier înainte de orice modificare și respectă-l. Dacă o cerere intră în conflict cu el, oprește-te și întreabă.

## Ce e aplicația

Notis: notițe, liste și memento-uri. Repo-ul acesta (notis) are codul web. Pachetul Android se construiește în repo-ul notis-android.

## Regulile

1. **Nicio funcție care merge nu se strică.** Fiecare setare și ecran are un test automat. Dacă un test care trecea acum pică, nu intră nimic până nu e reparat.
2. **Un bug, o schimbare.** Pornește din ultimul cod din repo, nu dintr-o copie din conversație. Înainte de cod, scrie lista fișierelor pe care le atingi și motivul. Dacă apare un fișier în plus, dacă atingi o componentă comună sau dacă schimbarea trebuie să ajungă și în notis-android, oprește-te și întreabă.
3. **Reparăm la sursă.** Un buton, un rând de setare sau un checkbox e definit o singură dată și refolosit. Nu copia logica în ecrane.
4. **Ordinea e fixă.** Test care pică, fix, toate testele verzi, commit. Dacă ceva bun se strică, faci revert. Nu repara peste fix.
5. **Stilul e într-un singur loc.** Fonturile, culorile și spațierile sunt variabile într-un fișier de teme. Text subțire și mai mare, fără bold în aplicație. Fiecare culoare are un sens fix, scris în fișierul de teme.
6. **Acțiunile distructive cer confirmare.** Ștergere, reset sau dezactivare: confirmare explicită și feedback vizibil după acțiune.
7. **Publicăm doar după „OK pe telefon”.** Vizualul se verifică întâi pe o pagină de test, cu screenshot. Pe main ajunge doar după ce utilizatorul scrie „OK pe telefon”.

## Cuvinte cu sens fix

- „OK pe telefon” înseamnă aprobarea utilizatorului după verificarea pe telefon. Singura aprobare care contează.
- „merge” înseamnă doar comanda git merge. Nu e aprobare.
- „STOP” înseamnă oprire imediată, fără nicio modificare în plus.

## Teste

- Framework: Playwright, pe un viewport de telefon (390×844). Dacă nu există încă, prima sarcină e configurarea lui, iar comanda de rulare se trece în acest fișier.
- Un test per setare și per ecran din INVENTAR.md. Acoperă setările, salvarea și ecranele principale.
- Nu schimba un test ca să treacă. Dacă un test pare greșit, spune de ce și întreabă înainte.
- Bug-urile deschise se scriu ca test.fail(). Dacă un test.fail() trece, scoți test.fail() în același commit cu fixul.

## Prima sarcină

Înainte de orice reparație, fără să modifici nicio funcționalitate:

1. Creează INVENTAR.md: fiecare ecran, setare și funcție, comportamentul așteptat și fișierul în care trăiește.
2. Scrie teste pentru ce merge acum.
3. Rulează testele pe starea curentă și raportează rezultatul.
4. Abia după asta începem bug-urile, unul câte unul.

## Module

- Fiecare funcție nouă sau reparată stă în fișierul ei, nu în fișierul altei funcții.
- Nu reorganiza codul existent în module fără acord. Reorganizarea e sarcină separată, după ce testele trec.
- Versiunile sunt tag-uri git, nu numere puse de mână pe module.

## Backup și revenire

- Înainte de fiecare sesiune: tag de backup la starea curentă, de forma backup-AAAA-LL-ZZ.
- Nu șterge tag-uri, branch-uri sau releases. Nu folosi git push --force pe main.
- Revenirea se face cu revert sau cu un tag, niciodată prin ștergerea istoricului.

## Raport la finalul fiecărei sesiuni

- Fișierele atinse, cu motivul.
- Testele rulate și rezultatul, copiat, nu rezumat.
- Ce nu ai putut verifica. Dacă nu poți rula testele, spune asta și nu scrie „gata”.
- Ce rămâne deschis.

## Când un bug e gata

Doar când testul lui trece, toate celelalte teste trec și utilizatorul scrie „OK pe telefon”.

## Bug-uri și sarcini deschise

- În Settings > Protecție ecran, butoanele de minute (Dezactivat, 1 min, 2 min...) și de viteză (Lentă, Normală, Rapidă) nu răspund la atingere și nu salvează nimic.
- Checkbox-ul „Afișează sfaturi”: textul e în afara casetei, iar bifa stă singură în mijloc.
- La atingerea unui control, liniile din jur dispar 1–2 secunde.
- Coin-ul de protecție se rotește pe fundal întunecat, deși tema e luminoasă.
- Afișarea versiunii și a commit-ului în Settings, dacă lipsește.

## Comunicare

- O temă per conversație. Dacă apare altceva, spune-o și propune o conversație nouă.
- Textul de copiat (comenzi, cod, mesaje) apare separat, în bloc propriu.
- Fișiere individuale, nu ZIP.
