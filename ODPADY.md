# Widżet odpadów – aktualizacja danych

Widżet na stronie głównej odczytuje `data/odpady.json`. Daty są wyznaczane na podstawie oficjalnego harmonogramu Gminy Leśna, a nie na podstawie domniemanych cykli. Czas dnia jest liczony dla Polski (Europe/Warsaw).

- `validFrom`, `validThrough`: zakres dat, dla którego potwierdzono harmonogram.
- `published`: data publikacji harmonogramu.
- `sourceUrl`: URL oficjalnego PDF (lesna.pl); `sourcePage`: strona komunikatu.
- `entries`: lista terminów ISO YYYY-MM-DD z typem `posortownicze`, `bio` lub `surowce`.

Po opublikowaniu nowego harmonogramu zweryfikuj wiersz „Złotniki Lubańskie, Złoty Potok, Sucha”, uzupełnij dane i datę końcową. Jeśli dostępne są kolejne miesiące, można pozostawić poprzednie terminy z tego samego zakresu i dopisać nowe. Nie zgaduj przyszłych terminów. Po wyczerpaniu potwierdzonych terminów widżet informuje o braku nowszych danych zamiast pokazywać fikcyjne daty.

W 2026 r. nr 14, 19, 20, 21, 28, 30, 31, 32 miały oddzielną trasę (trudne dojazdy). Nie znaleziono potwierdzonego odrębnego harmonogramu na 2027 r. Widżet pokazuje standardową trasę i kieruje do aplikacji operatora. Jeżeli gmina opublikuje osobny terminarz na 2027 r., należy zweryfikować listę adresów i dodać przełącznik tras z odrębnymi danymi.

Pierwsze dane: https://lesna.pl/wp-content/uploads/2026/12/Lesna_Harmonogram_01.2027.pdf (5, 19 stycznia – odpady posortownicze; 13 – bio; 22 – surowce wtórne).
