# Złoty Potok – wieś możliwości

Statyczna strona miejscowości i Stowarzyszenia Złoty Potok. Nie wymaga instalacji
pakietów ani konfiguracji serwera. Font Bona Nova jest dostarczany w plikach WOFF
z licencją SIL Open Font License 1.1.

## Publikacja w GitHub Pages

1. Rozpakuj archiwum ZIP do osobnego katalogu.
2. Utwórz na GitHubie nowe repozytorium (np. `zloty-potok`).
   Do bezpłatnego GitHub Pages użyj repozytorium publicznego. Przed upublicznieniem
   sprawdź treści, dokumenty i prawa do zdjęć; zawartość publicznego repozytorium jest widoczna dla każdego.
3. Wgraj **zawartość rozpakowanego katalogu**, zachowując podkatalogi.
   Plik `index.html` i plik `.nojekyll` powinny być bezpośrednio w głównym katalogu repozytorium.
   Możesz użyć Add file → Upload files albo lokalnego Gita.
4. W repozytorium przejdź do **Settings → Pages**.
5. Ustaw **Source: Deploy from a branch**, gałąź **main**, katalog **/ (root)**, kliknij **Save**.
6. Po wdrożeniu GitHub pokaże adres strony. Dla projektu zwykle będzie to
   `https://NAZWA-KONTA.github.io/zloty-potok/`.

Instrukcja GitHub: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Własna domena z OVH

Najpierw uruchom stronę pod adresem GitHub Pages. Następnie ustalisz nazwę domeny
zakupionej w OVH, ustawisz ją w Settings → Pages → Custom domain oraz skonfigurujesz
rekordy DNS w OVH zgodnie z instrukcją GitHub. Nie dodano jeszcze pliku CNAME,
ponieważ nazwa domeny nie została potwierdzona.

https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Zawartość i aktualizacje

- `index.html` – strona główna.
- `stowarzyszenie.html` – informacje o stowarzyszeniu.
- `polityka-prywatnosci.html` – polityka prywatności dostosowana do GitHub Pages (do akceptacji przed publikacją).
- `style.css` i `script.js` – wygląd i zachowanie menu.
- `assets/` – zdjęcia i fonty; istniejące podpisy i źródła zdjęć znajdują się na stronie.
- `dokumenty/` – statut i pusta deklaracja członkowska.
- `assets/fonts/BonaNova-OFL.txt` – licencja fontu.

Nie dodano otwartej licencji do całej strony – prawa do logo, treści i poszczególnych
zdjęć są odrębne.

## Do weryfikacji przed publicznym uruchomieniem

- [ ] Potwierdzić aktualność danych stowarzyszenia, dokumentów i treści historycznych.
- [ ] Wstawić oficjalny adres e-mail, kiedy skrzynka będzie gotowa.
- [ ] Zweryfikować licencje i oznaczenia zdjęć oraz zastąpić je w miarę możliwości własnymi.
- [ ] Uzupełnić galerię historyczną zdjęciami własnymi, na licencji umożliwiającej publikację
      lub za zgodą uprawnionych osób. W tym eksporcie trzy dotychczasowe skany pocztówek
      nie zostały dołączone; zachowano ich opisy i adresy źródeł.
- [ ] Potwierdzić politykę prywatności po konfiguracji hostingu i docelowych usług.

Paczka nie zawiera konfiguracji ani plików repozytorium ChatGPT Sites.
