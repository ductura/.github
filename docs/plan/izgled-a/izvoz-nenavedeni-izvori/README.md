# Izvoz rada: izvori koje student nije naveo u tekstu (ED-POB-106)

Daniel je 27. 12. 2026. potvrdio ovaj izgled. Podaci su izmišljeni.

- [izvoz.html](izvoz.html), [računalo](izvoz-racunalo.png), [mobitel](izvoz-390.png)

## Ponašanje

1. Odjeljak stoji na vrhu prozora „Izvoz rada” samo kad postoji barem jedan nenaveden izvor.
2. Nijedan izvor nije unaprijed označen. Na slici je jedan označen radi primjera.
3. Izbor vrijedi samo za Word i PDF iz tog prozora, ne sprema se i ne mijenja rad.
4. Uz Word i PDF piše koliko dodatnih izvora ulazi, a uz oblike koji izbor ne podržavaju da ih nema.
5. Svi postojeći oblici izvoza i napomene ostaju; slika prikazuje samo tri.

## Rute (ugovor 1.497.0)

- Word: `GET /api/v1/works/{documentId}/export/with-uncited?uncited=all|<id>,<id>` (`versionId` nije obavezan)
- PDF: `GET /api/v1/assignments/{assignmentId}/works/{documentId}/export/pdf/with-uncited?uncited=…`
- Najviše 100 izvora; nepoznat izvor vraća 422. Bez odabira ostaju postojeće rute.
