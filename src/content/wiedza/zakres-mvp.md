---
title: "Jak próbuję ustalić zakres pierwszej wersji aplikacji?"
metaTitle: "Zakres MVP – jak wybrać funkcje? | Karol Modelski"
description: "Jak ustalić zakres MVP? Na przykładzie Numerabble pokazuję, jak odróżniam prototyp od pierwszej użytecznej wersji aplikacji i wybieram kluczowe funkcje."
teaser: "Makieta, prototyp i MVP mogą odpowiadać na różne pytania. Pokazuję, jak próbuję ustalić zakres pierwszej wersji aplikacji i od czego zaczynam."
cardDescription: "Na przykładzie Numerabble i hipotetycznej aplikacji do rezerwacji wizyt pokazuję, jak odróżniam makietę, prototyp i MVP oraz jakie pytania pomagają mi wybrać funkcje na start."
category: "produkty-cyfrowe"
order: 0
publishedAt: 2027-01-04
keyTakeaways:
  - "Makieta i działający produkt mogą odpowiadać na różne pytania."
  - "Zakres MVP warto ustalać wokół zadania, które użytkownik ma móc wykonać."
  - "Ograniczony zakres nie powinien oznaczać rezygnacji z funkcji niezbędnych do wykonania tego zadania."
  - "Przed budową dobrze ustalić, czego chcemy dowiedzieć się po udostępnieniu pierwszej wersji."
---

Podczas jednego ze spotkań dotyczących Numerabble musieliśmy wrócić do pytania, co właściwie ma powstać na danym etapie projektu: klikalna makieta czy już działająca gra?

To różnica, która przekłada się na zakres pracy całego zespołu. Na makiecie można pokazać, jak gracz wykonuje ruch. Żeby mógł rozegrać partię, potrzebna jest już mechanika gry, która rozpoznaje poprawne ruchy, nalicza punkty i reaguje na to, co dzieje się na planszy.

Numerabble to cyfrowa adaptacja gry planszowej, nad którą pracowałem z zespołem jeszcze przed powstaniem TAU Technologies. W rozmowach z klientem pomagałem ustalić, co powinno znaleźć się w kolejnych etapach projektu.

To doświadczenie dobrze pokazuje, dlaczego przy nowych aplikacjach interesuje mnie nie tylko lista funkcji, ale także cel pierwszej wersji.

## Co tak naprawdę chcemy sprawdzić?

Makieta pozwala zobaczyć, jak użytkownik będzie poruszać się po aplikacji. Prototyp może pomóc sprawdzić wybraną interakcję albo rozwiązanie techniczne, niekoniecznie odtwarzając działanie całego produktu.

MVP (minimum viable product) rozumiem jako pierwszą użyteczną wersję produktu, która pozwala zweryfikować konkretne założenie o jego użytkownikach lub wartości.

W przypadku Numerabble powstała działająca gra w przeglądarce. Jej silnik sprawdza poprawność ruchów, nalicza punkty i umożliwia grę z komputerem. Można więc udostępnić grę użytkownikom i obserwować, jak z niej korzystają.

Samo stworzenie działającego produktu nie odpowiada jednak jeszcze na pytanie o popyt czy rentowność.

[Więcej o realizacji Numerabble na stronie TAU Technologies](https://tautechnologies.pl/realizacje/numerabble).

<figure>
  <img src="/images/wiedza/zakres-mvp-makieta-prototyp-mvp.webp" alt="Porównanie makiety, prototypu i MVP oraz pytań, na które pozwalają odpowiedzieć" width="1600" height="900" loading="lazy" decoding="async" />
  <figcaption>Trzy formy rozwiązania mogą odpowiadać na różne pytania</figcaption>
</figure>

## Najpierw zadanie, potem lista funkcji

Wyobraźmy sobie przedsiębiorcę, który planuje aplikację do rezerwowania wizyt. Jeżeli chce sprawdzić, czy klienci będą samodzielnie wybierać terminy, pierwsza wersja powinna pozwolić im zobaczyć dostępne godziny, zarezerwować wizytę i otrzymać potwierdzenie.

Program lojalnościowy, rozbudowany profil klienta czy integracja z kilkoma kalendarzami mogą poczekać, o ile nie są niezbędne do przeprowadzenia takiego testu.

Nie chodzi mi o to, żeby za wszelką cenę ograniczyć liczbę funkcji. Jeżeli użytkownik nie może skutecznie zarezerwować wizyty, nie dowiemy się, czy chce korzystać z takiego rozwiązania.

Podobnie ograniczony zakres nie zwalnia nas z dbania o bezpieczeństwo i poprawność tych elementów, które faktycznie udostępniamy użytkownikom.

<figure>
  <img src="/images/wiedza/zakres-mvp-zakres-rezerwacji.webp" alt="Przykład zakresu MVP: dostępne terminy, rezerwacja, potwierdzenie oraz opcjonalne rozszerzenia" width="1600" height="900" loading="lazy" decoding="async" />
  <figcaption>Hipotetyczny przykład: zakres pierwszej wersji aplikacji do rezerwacji wizyt</figcaption>
</figure>

## Pięć pytań, od których próbuję zacząć

1. **Dla kogo?** Kto ma korzystać z pierwszej wersji aplikacji i w jakiej sytuacji?
2. **Jakie zadanie?** Co użytkownik powinien móc zrobić od początku do końca?
3. **Jakie założenie?** Czego jeszcze nie wiemy i co chcemy sprawdzić?
4. **Jaki zakres?** Bez czego zadanie się nie uda, a co możemy świadomie odłożyć?
5. **Co dalej?** Jakie zachowania lub opinie użytkowników pomogą nam podjąć decyzję o kolejnym etapie?

W hipotetycznym przykładzie rezerwacji sprowadziłbym to do jednego zdania: pierwsza wersja ma pozwolić klientowi samodzielnie zarezerwować wizytę, a nam pokazać, czy potrafi przejść przez cały proces bez pomocy.

Nie jest to jeszcze specyfikacja techniczna. Jest jednak punktem wyjścia do rozmowy o zakresie, wycenie oraz tym, czy rzeczywiście warto już budować aplikację.

## Jak przekładamy to na pracę w TAU Technologies?

Właśnie dlatego w TAU wyodrębniliśmy [Blueprint](https://tautechnologies.pl/oferta/blueprint) jako osobny etap projektowania rozwiązania. W jego ramach wspólnie z klientem ustalamy zakres, przygotowujemy klikalną makietę jednego kluczowego scenariusza oraz plan dalszych prac z szacunkowymi kosztami.

Dzięki temu klient może zapoznać się z projektem przed decyzją o budowie aplikacji. Jeżeli ma już wystarczająco dobrze określony zakres, nie musi zaczynać od tego etapu.

W decyzjach dotyczących produktu potrzebuję perspektywy osoby, która zna swoich użytkowników, oraz wiedzy technicznej zespołu. Sam nie mogę z góry przesądzić, czy produkt odniesie sukces.

Chcę natomiast, żebyśmy przed rozpoczęciem budowy mieli wspólną odpowiedź na dwa pytania: co dokładnie ma działać i czego chcemy się dowiedzieć, kiedy zacznie działać?

Podobne pytania o sprawdzanie założeń biznesowych rozwijam w [Growth Lab](/growth-lab/).

O tym, jak uczę się budować TAU Technologies i podejmować kolejne decyzje biznesowe, piszę w [Dzienniku Foundera](/newsletter/). Jeśli interesuje Cię ta droga, zapraszam do newslettera.
