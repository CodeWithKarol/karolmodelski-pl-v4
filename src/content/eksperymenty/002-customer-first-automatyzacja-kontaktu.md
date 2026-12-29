---
number: "#002"
metaTitle: "Customer First: automatyczne potwierdzenie zgłoszenia – #002"
description: "Jak testowałem automatyczne potwierdzenia zgłoszeń z Meta Ads: od arkusza i e-maila, przez webhook, do SMS-a. Wyniki techniczne i ograniczenia."
lead: "Potencjalny klient poprosił o telefon zamiast rezerwacji terminu. Ta prośba skłoniła mnie do sprawdzenia, czy mogę uprościć pierwszy kontakt: od automatycznego e-maila do potwierdzenia SMS."
keywords:
  - "Growth Lab"
  - "Customer First"
  - "automatyzacja obsługi zgłoszeń"
  - "Meta Ads"
  - "Make"
  - "webhook"
  - "SMS"
  - "TAU Technologies"
keyTakeaways:
  - "Kontrolowane próby 15–17.12.2026 potwierdziły uruchomienie webhooka, blokadę powtórnej wysyłki w ścieżce e-mail i odbiór testowego SMS-a po poprawce kodowania UTF-8."
  - "Otrzymanie wiadomości testowej nie potwierdza jeszcze, że każdy klient otrzyma potwierdzenie — weryfikacja działania produkcyjnego pozostaje otwarta."
  - "To test techniczny, a nie porównanie e-maila i SMS-a ani pomiar wpływu na liczbę rozmów, umów czy oszczędność czasu."
publishedAt: 2027-01-18
dataAsOf: 2026-12-17
order: 2
---

Potencjalny klient poprosił mnie, żebym do niego zadzwonił. Nie miał czasu wybierać terminu rozmowy w kalendarzu.

To zdanie skłoniło mnie do zastanowienia się, czy proces, który przygotowałem, jest wygodny przede wszystkim dla klienta, czy dla mnie. Z mojej perspektywy samodzielna rezerwacja pozwala uporządkować kalendarz. Z perspektywy drugiej osoby oznacza wykonanie kolejnego kroku, zanim w ogóle porozmawiamy.

Chciałem zacząć od prostszej rzeczy: po wysłaniu formularza klient powinien wiedzieć, że jego zgłoszenie dotarło i czego może się spodziewać. Rozmowa nadal miała należeć do mnie.

## Pytanie badawcze

Czy potrafię automatycznie potwierdzić przyjęcie zgłoszenia z Meta Ads, korzystając z istniejących narzędzi, bez ręcznego sprawdzania arkusza i bez dublowania wiadomości?

## Hipoteza

Prosty, przewidywalny mechanizm reagujący na nowe zgłoszenie może ograniczyć liczbę ręcznych czynności. Chciałem też sprawdzić, czy wiadomość może trafiać do właściwego odbiorcy i czy powtórzenie tego samego zdarzenia nie prowadzi do kolejnej wysyłki.

Nie zakładałem, że sama wiadomość zwiększy liczbę rozmów czy podpisanych umów. To osobne pytania, na które nie odpowie próba techniczna.

## Jak przebiegały testy?

### 15 grudnia — pierwszy wariant: e-mail z arkusza

Zacząłem od istniejącego arkusza, w którym zapisywały się zgłoszenia. Przy pomocy Make przygotowałem prosty scenariusz: wykrycie nowego rekordu, sprawdzenie danych, kontrola powtórzeń i wysłanie potwierdzenia e-mail.

Pierwsze wiadomości testowe nie wyświetlały się prawidłowo. Zmiana sposobu ich kodowania pomogła rozwiązać problem. W kontrolowanych próbach sprawdziłem również dynamiczne adresowanie i blokadę ponownej wysyłki.

Arkusz pozostał miejscem gromadzenia danych, ale scenariusz sprawdzał nowe rekordy co godzinę. To nie było jeszcze reagowanie bezpośrednio na zgłoszenie.

### 16 grudnia — zamiast odpytywać arkusz, reagować na zdarzenie

Kolejny wariant wykorzystywał webhook Meta — sygnał o nowym zgłoszeniu, który uruchamia scenariusz, zamiast czekać na kolejny planowy odczyt arkusza.

Sprawdziłem osobno uruchomienie scenariusza i kontrolowaną wysyłkę do własnej skrzynki. Wiadomość dotarła. Następnie przełączyłem wysyłkę na nową ścieżkę, pozostawiając arkusz jako rejestr.

### 17 grudnia — SMS zamiast e-maila

Ponieważ następnym krokiem miał być telefon, postanowiłem przetestować krótką wiadomość SMS. Miała wyjaśnić, kto się skontaktuje, z jakiego numeru i w jakiej sprawie.

Pierwsza otrzymana wiadomość miała błędnie wyświetlane polskie znaki. Po zmianie kodowania na UTF-8 ponowny kontrolowany SMS dotarł w poprawnej formie.

Wówczas przełączyłem automatyczne potwierdzenie na SMSAPI. Mechanizm nie korzystał z generatywnej AI; jego zadaniem było wykonanie konkretnej, z góry określonej czynności.

<figure>
  <img src="/images/growth-lab/002-customer-first-flow.webp" alt="Schemat potwierdzenia zgłoszenia: formularz Meta, webhook, kontrola powtórek i SMS" width="1600" height="900" loading="lazy" decoding="async" />
  <figcaption>Uproszczony schemat ścieżki technicznej, nie wynik sprzedażowy.</figcaption>
</figure>

## Co rzeczywiście udało się sprawdzić?

| Element | Udokumentowana obserwacja |
| --- | --- |
| Wykrycie zdarzenia | Testowe zdarzenie Meta uruchomiło scenariusz webhooka. |
| Kontrola powtórek | Blokada ponownej wysyłki została sprawdzona w pierwotnej ścieżce e-mail. |
| Odbiór e-maila | Otrzymałem kontrolowaną wiadomość we własnej skrzynce. |
| Odbiór SMS-a | Po poprawce kodowania otrzymałem poprawny testowy SMS. |

Nie jest to porównanie skuteczności e-maila i SMS-a ani pełna walidacja procesu produkcyjnego. Otrzymanie wiadomości testowej nie odpowiada na pytanie o to, czy każdy klient otrzyma potwierdzenie. Pomyślne wykonanie modułu wysyłki nie jest też automatycznie raportem doręczenia.

## Czego jeszcze nie wiem?

Nie wiem, czy dzięki tej zmianie więcej osób odbierze telefon, umówi rozmowę lub zdecyduje się na współpracę. W ramach opisanych prób nie mierzyłem tych efektów ani rzeczywistych oszczędności czasu.

Chcę weryfikować dalsze zdarzenia: poprawne działanie mechanizmu dla realnych zgłoszeń, moment osobistego kontaktu i rzeczywiście odbyte rozmowy. Ważne są też preferencje odbiorcy, właściwa podstawa kontaktu oraz możliwość zatrzymania wysyłki, gdy jest zbędna.

W [Growth Lab #001](/growth-lab/001-meta-ads-do-podpisanej-umowy/) zacząłem rozdzielać zgłoszenie od płacącego klienta. Tutaj stosuję podobną zasadę do automatyzacji: wysłana wiadomość nie jest jeszcze rozmową ani sprzedażą.

## Wniosek

Zamiast zaczynać od budowania zaawansowanego systemu sprzedażowego, sprawdziłem jeden mały element istniejącego procesu. Dzięki kontrolowanym próbom wiem, które części techniczne udało się uruchomić i jakie błędy trzeba było usunąć. To odrębne od oceny, czy zmiana rzeczywiście pomaga klientom.

W dalszym ciągu chcę osobiście rozmawiać z ludźmi, którzy zgłaszają się ze swoim pomysłem. Automatyzacja ma ograniczać zbędne kroki, a nie zastępować rozmowę.

## Dziennik aktualizacji

- 15.12.2026 — pierwsze próby e-mail i blokada powtórzeń.
- 16.12.2026 — test webhooka oraz kontrolowany odbiór e-maila.
- 17.12.2026 — SMSAPI, poprawka polskich znaków i kontrolowany odbiór SMS.
- Kolejna aktualizacja: weryfikacja działania produkcyjnego oraz obserwacje biznesowe po zebraniu odpowiednich danych.

Jeśli interesuje Cię, jak podejmuję podobne decyzje podczas rozwijania firmy, zapraszam do [Dziennika Foundera](/newsletter/).
