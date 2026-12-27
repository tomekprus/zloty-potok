# Aktualności i archiwum wydarzeń

## Struktura

- `index.html#aktualnosci` – aktualne sprawy mieszkańców i ostatnie wydarzenia. Każdy nagłówek prowadzi do pełnego wpisu.
- `aktualnosci/<slug>.html` – informacje o działaniach i inicjatywach (np. chodnik przy DW360, strategia wsi).
- `wydarzenia/<slug>.html` – stała podstrona zapowiedzi i późniejszej relacji z konkretnego wydarzenia. Dla wydarzeń cyklicznych uwzględnij rok, np. `smaki-swojaki-2027.html`.
- `archiwum.html` – katalog zakończonych wydarzeń, w grupach rocznych; najnowsze na górze.
- `assets/wydarzenia/<slug>/` – zdjęcia i materiały danego wydarzenia.

## Publikacja i archiwizacja

1. Utwórz stronę wydarzenia w `wydarzenia/`, korzystając z istniejącego szablonu ze wspólnym nagłówkiem i stopką. Zapisz datę, miejsce i opis, jeśli są potwierdzone. Dodaj link w aktualnościach na stronie głównej.
2. Po wydarzeniu uzupełnij tę samą podstronę o relację, zdjęcia, podpisy i ewentualne materiały. Zmień status na „Wydarzenie zrealizowane”. Nie zmieniaj adresu strony, aby udostępnione wcześniej linki działały.
3. Dodaj wpis do odpowiedniego roku na `archiwum.html`, z nagłówkiem prowadzącym do tej samej podstrony, krótkim opisem i potwierdzoną datą.
4. Najnowsza relacja może przez pewien czas pozostać na stronie głównej. Gdy pojawią się nowe aktualności, usuń z niej starszą kartę – **nie usuwaj strony wydarzenia**.
5. Używaj zdjęć z uregulowanymi prawami do publikacji. Nie wymyślaj dat ani informacji o przebiegu.

Na obecnym etapie katalog jest utrzymywany ręcznie w HTML. Nie wymaga CMS ani dodatkowego hostingu.
