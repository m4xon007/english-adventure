# English Adventure – Misja 25 🦄 — v2.6.0

Gra edukacyjna PWA dla dzieci uczących się angielskiego (klasy 1–3), zoptymalizowana dla dzieci z co najmniej rokiem nauki.

## Funkcje
- 12 bohaterów do wyboru, osobne profile, poziom klasy 1/2/3.
- 10 odblokowywanych krain tematycznych, 379 słówek w pliku `vocabulary.json`.
- Misje po 25 zadań; 2 próby na pytanie; 3 podpowiedzi na misję.
- Typy: EN→PL, PL→EN, brakująca litera, układanie liter, rozpoznawanie obrazka, wybór obrazka, słuchanie (gdy urządzenie obsługuje), uzupełnianie zdania.
- Punkty 10/5/3/0, naklejki, ranking lokalny, nagroda rodzicielska +5 minut grania na tablecie (raz na dzień i profil).
- Wybór słówek z priorytetem powtórek, przypominanie 1/3/7/14/30 dni, zapis przerwanej misji.
- Kopie zapasowe i odtwarzanie postępów w JSON.
- Brak reklam, backendu, analityki, logowania i zewnętrznych skryptów.

## GitHub Pages – publikacja BEZ Node.js
1. Utwórz nowe repozytorium GitHub, np. `english-adventure` (Public).
2. **Rozpakuj ZIP**. Wgraj **zawartość folderu** `english-adventure` do **głównego katalogu repozytorium** (nie sam plik ZIP i nie dodatkowy folder).
3. W GitHub otwórz **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
4. Wybierz gałąź `main` i katalog `/(root)`; zapisz.
5. Po opublikowaniu otwórz `https://TWOJ-LOGIN.github.io/english-adventure/`.
6. Na Androidzie otwórz stronę w Chrome i wybierz **Zainstaluj aplikację** / **Dodaj do ekranu głównego**.

Możesz także użyć innej nazwy repozytorium: dzięki względnym ścieżkom aplikacja działa pod dowolną ścieżką GitHub Pages.

## Lokalne testy
Aplikacja nie potrzebuje procesu budowania ani instalowania zależności. Aby testować ją lokalnie, uruchom prosty serwer HTTP w tym folderze:

```bash
python -m http.server 8000
```

Potem otwórz `http://localhost:8000`.

**Uwaga:** dwukrotne kliknięcie `index.html` może nie działać, bo przeglądarki blokują pobieranie JSON z lokalnego `file://`.

## Dane i offline
Po pierwszym pełnym otwarciu online PWA buforuje pliki (service worker). Kolejne uruchomienia mogą działać offline. Postępy są przechowywane w `localStorage` **osobno dla adresu aplikacji i przeglądarki**, nie w chmurze. Usunięcie danych witryny powoduje utratę wyników — używaj eksportu kopii JSON w strefie rodzica. Zmiana repozytorium/adresu powoduje zmianę magazynu danych. Dostępność angielskiego głosu `speechSynthesis` offline zależy od tabletu i zainstalowanych głosów.

## Szczegóły gry i ograniczenia
- Poziomy klas sterują przede wszystkim trudnością losowania; słówka są pogrupowane w krainach. Na starcie polecamy klasę 2 dla dzieci mających już dwa lata nauki.
- Kolejną krainę odblokowuje się po **dwóch misjach** z bieżącej krainy, każdej z co najmniej 18 poprawnymi pytaniami.
- Za poprawną odpowiedź z podpowiedzią jest 3 pkt, bez podpowiedzi za pierwszym razem 10 pkt, za drugim 5 pkt; po 2 błędach 0 pkt.
- Misje korzystają z 25 różnych słów w miarę dostępności. Inteligentny dobór ma charakter prostego algorytmu priorytetów, bez AI online.
- Obrazki w zadaniach są reprezentowane przez emoji systemowe. Wygląd zależy od urządzenia; wersja z ilustracjami artystycznymi może zostać dodana później.
- W tej lekkiej wersji przechowywanie danych wykorzystuje `localStorage` (nie IndexedDB); jest wystarczające dla kilku profili i kilkuset słów, ale wymaga regularnych kopii zapasowych.
- Uzupełnianie zdania to na początek prosta rama językowa. W kolejnych aktualizacjach warto dodać autentyczne, zróżnicowane zdania i nagrania lektora.

## Licencja
Projekt stworzony na prywatne potrzeby edukacyjne. Słownictwo i kod są edytowalne.

## Aktualizacja v1.1.0
- Dostosowano 379 słówek do klas 1–3.
- Zadania z obrazkiem wymagają odpowiedzi po angielsku.
- Dodano polskie znaczenie w zadaniach z brakującą literą.
- Dodano odsłuch do każdego pytania.
- Zadania zdaniowe mają przygotowane przykłady.
- Ograniczono losowanie do słownictwa wybranej klasy.
- Dodano numer wersji i sprawdzanie aktualizacji.

Historyczne wyniki pozostają zapisane lokalnie; niezgodne niedokończone misje mogą zostać wyczyszczone.


## v1.2.0 – trzy etapy

Odkrywca: 18/25. Ekspert: 21/25. Mistrz: 22/25 oraz 18 poprawnych za pierwszym razem bez podpowiedzi. Krainy odblokowujemy od nowa; historia, wyniki, punkty i naklejki zostają zachowane. Dodano rozgrzewkę 10 pytań i preferencje dostępności.


## v1.2.1 — Wielki Sprawdzian

Każda kraina ma cztery etapy: Odkrywca (18/25), Ekspert (21/25), Mistrz Krainy (22/25 i 18 bez błędu) oraz Wielki Sprawdzian (22/25 i 18 bez błędu za pierwszym razem, bez podpowiedzi). Sprawdzian dobiera 25 różnych słów ze słownika danej krainy, preferując zadania pisowni, słuchania i zdań. Dopiero zaliczenie sprawdzianu odblokowuje kolejną krainę. Profile, stare wyniki, naklejki i ukończone etapy 1–3 pozostają zachowane; przy 3/4 gracz przechodzi do sprawdzianu.


## v2.6.0 — ciekawsze komentarze i rzadsza nagroda czasu
- 140 komentarzy pozytywnych, 24 zachęt do drugiej próby, 23 komunikatów do powtórki. Nie powtarzamy ostatnich 12 komentarzy.
- 240 różnych naklejek (emoji i warianty ozdobne), najpierw losujemy niezdobyte wzory.
- Bonus +5 minut wyłącznie za Wielki Sprawdzian (25/25 poprawnych, minimum 20 za pierwszym razem bez podpowiedzi, zero użytych podpowiedzi), maksimum jedna nagroda w danej krainie oraz jedna dziennie.
- Zwykły próg zaliczenia Wielkiego Sprawdzianu pozostaje bez zmian: 22/25 (88%) i 18 za pierwszym razem bez podpowiedzi.


## v2.6.0 – gra planszowa i program nauki
- Zachowano 10 krain jako interaktywną trasę na mapie; docelowo 12 po uzupełnieniu słownictwa.
- W każdej krainie 4 etapy i postać do uratowania. Wielki Sprawdzian obejmuje do 5/25 pytań z poprzednich krain.
- Pierwsze zaliczenie sprawdzianu i uratowanie postaci przyznaje informację o bonusie +5 min. Powtórne ukończenie tej samej krainy nie daje kolejnego bonusu.
- Księga Skarbów grupuje naklejki wg krain i pokazuje uratowanych bohaterów.
- Strefa rodzica zawiera 25 tematów gramatycznych z czterema statusami, osobno dla profilu. Zadania pozostają wyłącznie ze słówek.
- Historyczne profile, punkty i odblokowane krainy pozostają zachowane.


## v2.6.0 — rozszerzalne krainy
- Krainy i bohaterowie w `content/worlds.json`: można dodać następny rozdział z własną postacią, pod warunkiem uzupełnienia minimum 25 słówek z `grade: 1` i tym samym `world` w `vocabulary.json`.
- Księga, mapa, liczniki i odblokowania rosną automatycznie; poprzednie postępy nie są zerowane.
- Gramatyka w `content/grammar.json`: 25 tematów, statusy osobno dla profilu. `content/modules.json`: rejestr na przyszłość. Na razie pytania tylko ze słówek.
- Do 20% pytań Wielkiego Sprawdzianu przypomina poprzednie krainy.
- TypeScript/Vite i generowanie zadań gramatycznych pozostają osobnym etapem.


## v2.6.0 – Wielkie Wyprawy
- Osobny wybór wypraw; obecne 10 krain stanowi Wyprawę I. Wyprawa II jest zapowiedziana, ale nie jest jeszcze grywalna – wymaga nowych zadań i słownictwa.
- `content/expeditions.json` określa wyprawy, ich kolejność i krainy.
- Nowa nagroda +5 minut maksymalnie raz na dzień i profil; wszystkie postacie i naklejki nadal można zdobywać bez limitu.
- Zachowano identyfikatory krain, postępy i dane lokalne. Brak zmian w zadaniach gramatycznych.


## v2.6.0 – trudniejsze ćwiczenia
- Trzy nowe rodzaje: wpisywanie angielskiego słowa samodzielnie, układanie całego zdania z wyrazów, odnajdywanie literówki w przygotowanym zdaniu.
- Zadania wymagające samodzielności są szczególnie częste w Mistrzu Krainy i Wielkim Sprawdzianie; wcześniejsze etapy stopniowo je wprowadzają.
- Zdania pochodzą z ręcznie przygotowanej i istniejącej bazy zdań. Jeśli dla słowa brak zweryfikowanego zdania, aplikacja używa innych zadań, zamiast wymyślać nienaturalny tekst.
- Panel rodzica, limit nagród, wyprawy i profile zachowane. Zadania gramatyczne nadal nie są aktywowane.


## v2.6.0 — Wyprawa II: trzy nowe krainy
- Podwodne Królestwo, Wyspa Piratów, Wulkaniczna Dżungla: po 55 słówek (30 klasa 1, 15 klasa 2, 10 klasa 3), 165 razem.
- Odblokowanie drugiej wyprawy po zaliczeniu wszystkich dziesięciu krain Wyprawy I; historyczne postępy, nagrody i naklejki zachowane.
- Wyprawa II wymaga większej samodzielności już od pierwszego etapu, a w Wielkim Sprawdzianie zawiera 10 pytań z wcześniejszych krain.
- Nowe zdania wspierają układanie wypowiedzi i wyszukiwanie literówek. Konstrukcje gramatyczne z panelu rodzica nadal nie są automatycznie aktywowane.


## v2.6.0 – gramatyka pod kontrolą rodzica
- 51 ręcznie przygotowanych ćwiczeń we wszystkich 25 tematach; pytania wyboru dla statusu «w trakcie nauki», więcej wpisywania dla «utrwalamy» i «opanowane».
- Status «nie uczyliśmy się» blokuje temat. Zmiany dotyczą tylko nowych misji, bez przebudowy zapisanej w trakcie misji. Maksymalnie 3/5/7/8 zadań gramatycznych w etapach 1/2/3/4, zależnie od dostępnego materiału.
- Wielki Sprawdzian zachowuje wcześniejszy udział pytań powtórkowych; gramatyka zastępuje tylko pytania bieżącej krainy.
- Oddzielne statystyki poprawności gramatyki na profil. Brak zmian w punktacji, naklejkach i nagrodach.


## v2.6.0 — inteligentne powtórki i statystyki
- Panel rodzica: umiejętności rozpoznawania słów, tłumaczenia, pisowni, zdań, słuchania i gramatyki; procenty dopiero od 5 odpowiedzi.
- Zadania z błędami lub niepewnymi odpowiedziami mają wyższy priorytet w kolejnych misjach. Zadania gramatyczne dobierane są według wcześniejszych wyników i kontekstu krainy.
- Przycisk «Moja powtórka» wybiera 10 słówek o najwyższym priorytecie do ćwiczeń z odblokowanych krain. Brak bonusów, punktów rankingowych lub cofania postępu.
- Oddzielna historia ćwiczeń gramatycznych; stare dane i nieukończone misje zachowane.
- Procenty dotyczą poprawności, a nie formalnej oceny biegłości. Wyniki sprzed aktualizacji są uwzględnione tam, gdzie stare statystyki zawierają dane.


## v2.6.0 — Ukończenie Wyprawy II
- Trzy nowe krainy: Miasto Robotów (🤖 Robocik Błysk), Lodowa Kraina (🐧 Pingwinek Puszek), Świątynia Tajemnic (🦉 Sowa Atena).
- Wyprawa II liczy 6 krain, 330 słówek i 24 główne etapy. Łącznie 16 krain i 709 słówek w dwóch wyprawach.
- Nowe słówka po 55 na krainę (30 klasa 1, 15 klasa 2, 10 klasa 3). Rozszerzona baza zdań pomaga zwiększyć liczbę ćwiczeń z układania całych wypowiedzi i rozpoznawania literówek.
- 50 nowych ćwiczeń gramatycznych w kontekście nowych krain; 101 ćwiczeń łącznie dla 25 tematów, nadal tylko po ręcznym aktywowaniu przez rodzica.
- Poprzednie postępy, bonus +5 minut maksymalnie raz dziennie oraz 10 pytań powtórkowych w Wielkim Sprawdzianie Wyprawy II pozostają bez zmian.


## v2.6.0 — rozumienie kontekstu
- 32 krótkie scenki (2 na krainę): czytanki i dialogi. Dostępne od klasy 2, maksymalnie 1–2 zadania w misji.
- Na poziomach Mistrz i Wielki Sprawdzian dialogi mogą być czytane przez lektora TTS urządzenia. Transkrypcja jest ukryta do zakończenia pytania.
- Osobne statystyki słuchania i rozumienia tekstu, bez sztucznego zaliczania konkretnych słówek. Bez zmian profili, nagród i offline.


## v2.6.0 — CAN / CAN'T w praktyce
- Rozszerzono pulę ćwiczeń CAN / CAN'T i Can you...? o 22 przykłady (umiejętności, zakazy, możliwości, pozwolenie).
- Przy statusie „W trakcie nauki” pojawia się wybór odpowiedzi; „Utrwalamy” i „Opanowane” stopniowo częściej wymagają samodzielnego wpisania.
- Dostosowano priorytet ćwiczeń do statusu i wcześniejszych błędów; podpowiedzi wyjaśniają użycie CAN / CAN'T.
- Włączanie i wyłączanie przez Strefa rodzica → gramatyka → Can / Can't oraz Can you...?; tylko nowe misje. Postępy zachowane.


## v2.6.0 — wsparcie nauki
- Trzy podpowiedzi w zadaniach układania zdań automatycznie umieszczają słowa w odpowiednich miejscach. Ujawnione słowa są nieruchome. Zaliczenie bez pomocy liczone jak wcześniej.
- Sówka tłumaczy każdy z 25 tematów gramatycznych prostym językiem, bez punktowej kary.
- Panel rodzica pokazuje, ile razy dziecko poprosiło o wyjaśnienia i podpowiedzi w gramatyce. Adaptacja ułatwia pytania przy trudnościach bez zmiany statusów rodzica.
- Profile i zapisane misje zachowane.


## v2.6.0 — English Adventure uczy i nagradza
- Sówka pokazuje mini-lekcję przy pierwszym spotkaniu z aktywowanym tematem na etapie „W trakcie nauki”. Wyjaśnienie jest darmowe.
- Nowy tryb mini-lekcji do sześciu pytań gramatycznych, gdy rodzic aktywował temat; za pierwszą ukończoną mini-lekcję z co najmniej 4 poprawnymi odpowiedziami jedna naklejka tematyczna. Bez dodatkowych minut tabletu.
- Plecak Odkrywcy: pióro (słowo w zdaniu), kryształ (usuwa dwie opcje), klepsydra (trzecia próba), eliksir (przypomnienie). Przedmioty zużywają się, ograniczenie jeden na misję, maksymalnie sześć w plecaku.
- Można znaleźć jeden przedmiot dziennie po ukończeniu pełnej misji z co najmniej 18 poprawnymi odpowiedziami. Nie ma łupów za rozgrzewkę ani mini-lekcję.
- Komentarze Sówki zależne od nauki, pomyłki, sukcesu i zdobycia łupu. Ekwipunek traktowany jest jako podpowiedź: nie zalicza bez pomocy, nie usuwa obowiązku nauki.
- Stare profile, nagrody i progres pozostają bez zmian; dodano pola migracji z domyślnie pustym plecakiem.


## v2.6.0 — Dziennik Sówki i odznaki umiejętności
- Dziennik rodzica prezentuje ostatnie 7 dni zakończonych sesji, liczbę odpowiedzi samodzielnych i z pomocą, oraz mocne strony i tematy do poćwiczenia. Do historycznych statystyk nie dopisuje fikcyjnych dat.
- Odznaki gramatyczne: Odkrywca (min. 5 samodzielnych poprawnych odpowiedzi w co najmniej 2 dniach i sesjach), Mistrz (12 w 3 dniach i sesjach). Wykorzystanie wyjaśnienia, podpowiedzi albo przedmiotu nie liczy się do samodzielnych.
- Odznaki widoczne w Księdze Skarbów i Dzienniku Sówki. Nie przyznają automatycznie minut ani przedmiotów. Obowiązuje limit 180 ostatnich zapisów dziennika na profil.
- Bez cofania ukończonych misji; import i eksport profili nadal działają.


## v2.6.0 — Plan Nauki Sówki
- Proponuje temat spośród zagadnień odblokowanych przez rodzica na podstawie nowych tematów, liczby odpowiedzi samodzielnych, podpowiedzi i czasu od ostatniej sesji (po 1 i po 3 dniach).
- Tematy trudniejsze i te, które wymagają powtórki, mają pierwszeństwo. Jeśli wszystkie były dziś ćwiczone, Sówka nie udaje pilnej konieczności nauki.
- Ręczny wybór dowolnego dozwolonego tematu, bez zmieniania planu rodzica; mini-lekcja trwa maksymalnie sześć pytań, nie generuje dodatkowych minut i respektuje zasady naklejek.
- Widok dostępny z mapy wypraw, listy wypraw i panelu rodzica. Dane pochodzą z lokalnego Dziennika Sówki.


## v2.6.1 — stabilizacja danych i oceniania
- Uszkodzony zapis lokalny otwiera ekran odzyskiwania, bez nadpisywania profili. Kopię surowych danych można pobrać przed dobrowolnym resetem lub importem.
- Import i odczyt stanu walidują strukturę profili i liczbowe pola wyników. Import działa transakcyjnie; nieudany zapis przywraca poprzedni stan w pamięci.
- Service Worker usuwa tylko cache należące do English Adventure; przy niedostępnym JSON offline nie podstawia dokumentu HTML.
- Wyjaśnienie Sówki pozostaje darmowe punktowo, ale odpowiedź po otwarciu wyjaśnienia nie liczy się do warunku „za pierwszym razem” i samodzielnych powtórek.
- Dziennik Sówki zapisuje identyfikatory ćwiczeń, aby algorytm rotacji mógł unikać natychmiastowych powtórek.


### Testy regresyjne (Node.js 22)

Uruchom lokalnie: `node --test tests/*.test.cjs`. Workflow GitHub Actions uruchamia testy dla zmian w `main` i pull requestów. **Uwaga:** automatyczna publikacja GitHub Pages może nadal działać niezależnie od wyniku testów; jej zablokowanie wymaga osobnych ustawień ochrony gałęzi lub procesu wdrożenia.


## v2.7.0 — Opowieści Zaginionych Bohaterów i nauka bez frustracji
- Każda z 16 krain ma interaktywny prolog: spotkanie z bohaterem, sześć słówek i tajemnicze zniknięcie przewodnika. Fabularne wskazówki pojawiają się przy zaliczaniu etapów.
- Dwie dobrowolne zagadki ze słówek poznanych w prologu: wykreślanka i krzyżówka. Darmowe podpowiedzi Sówki; jednorazowe Kryształ Odkrywcy i Pióro Sówki odblokowują dodatkową wskazówkę. Zagadki nie dają dodatkowych minut tabletu.
- Bezpłatne „🦉 Nie znam tego słówka” pokazuje angielski zapis i polskie znaczenie, bez odejmowania prób. Trudne wpisywanie zmienia się w prostszy wybór. Wsparcie nie liczy się do samodzielnych wyników.
- Nowe słówka otrzymują przede wszystkim zadania rozpoznawania, zanim pojawi się dyktando i samodzielna pisownia.
- Polskie znaczenia wszystkich 171 zdań do rozsypanek. Stopniowane wsparcie szyku: gotowe słowa, glosariusz zaimków, a potem samodzielność.
- Stare profile i rozpoczęte misje są zachowane. Dodano możliwość resetu samych ustawień bez usuwania postępów.
- Testy regresyjne rozszerzone o scenariusze historii, zagadek, ekwipunku i wspomagania nauki.


## v2.7.1 — słówka w każdym rozdziale historii
- Prolog każdego świata wprowadza 10 słówek, w dwóch porcjach po pięć. Następne rozdziały otwierają się po ukończeniu etapów Odkrywca, Ekspert i Mistrz Krainy. Dla większych baz kolejne porcje są nieco dłuższe, ale każda plansza nadal ma maksymalnie pięć słów.
- Cała baza 25–55 słówek dostępnych dla klasy zostaje przypisana do czterech rozdziałów. Wielki Sprawdzian jest dostępny dopiero po ich poznaniu. Zaliczone słowa wracają w kolejnych ćwiczeniach.
- Zwykła misja korzysta ze słówek wcześniej wprowadzonych lub ćwiczonych, bez testowania nieznanych wyrazów. Pełne misje zachowują 25 pytań; jeden wyraz może wrócić w różnych typach ćwiczeń.
- Zapis etapów i nauki zachowuje zgodność ze starszymi profilami; nieukończony sześciowyrazowy prolog z v2.7.0 można dokończyć.
- Rozszerzone automatyczne testy progresji słownictwa, znajomości materiału i przechodzenia między rozdziałami.
