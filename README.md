# Tatovør

En app der samler tatovører og studier ét sted, så man kan finde den artist der passer
til sin idé ud fra portfolio, anmeldelser og pris og sende en anmodning på en ledig tid.
Kunde og tatovør kan skrive sammen om anmodningen, og når tatoveringen er lavet, kan kunden
skrive en anmeldelse. Tatovørerne har deres egen side med indbakke, kalender og portfolio.

Navne, priser og de første anmeldelser i appen er opdigtede.

Start app:

```bash
npm install
npx expo install --fix
npx expo start
```

Scan QR-koden med Expo Go. På eduroam: `npx expo start --tunnel`.




Hvad kan appen?

For kunder det hele kan ses uden login

- Udforsk: filtrér på stilart, og se listen med det bedste match øverst.
- Profiler med vurdering, stilarter, tatovørens egne portfolio-billeder (helede er markeret), anmeldelser og et prisestimat for hver størrelse.
- Kort over studierne. *Find nærmeste tatovør* finder din position, regner afstanden ud til hvert studie og viser det nærmeste.
- Send en anmodning: vælg stilart, størrelse og placering, beskriv motivet, tilføj referencebilleder fra kameraet eller galleriet, og vælg tid. Er man ikke logget ind, bliver man bedt om det, når man sender - det udfyldte bliver gemt imens.
- Beskeder til tatovøren om netop den anmodning. Nye beskeder giver en prik og et tal på fanen.
- Mine bookinger med status. Når tatovøren svarer, skifter status med det samme.
- Anmeldelser: når tatoveringen er lavet, kan man give 1–5 stjerner og skrive en anmeldelse. Den får mærket *Booket gennem appen* og tæller med i tatovørens vurdering.
- Påmindelser aftenen før og en time før, så snart tatovøren har godkendt tiden.
- Ingen dobbeltbookinger: tider som andre har booket, bliver grå i tidsvælgeren med det samme.

For tatovører - vælg *Jeg er tatovør*, når du opretter dig

- Indbakke med nye anmodninger øverst og et tal på fanen (nye anmodninger og nye beskeder).
- Svar på en anmodning: se motiv, referencebilleder, stilart, størrelse, placering og prisestimat. Skriv til kunden, hvis der mangler noget. Godkend eller afvis.
- Aflys en bekræftet tid, eller markér den som gennemført, så kunden kan anmelde.
- Kalender for de næste 14 dage.
- Profil: læg billeder i portfolioen med kameraet eller fra galleriet, skriv en kort tekst, markér helede tatoveringer, se dine anmeldelser, og se profilen som kunderne ser den.


Lagring

Lige nu gemmes alt på telefonen med AsyncStorage
`database/lokalDatabase.js` og `database/lokalLogin.js` har de samme funktioner som Firebase
(`ref`, `get`, `set`, `update`, `push`, `onValue`, `createUserWithEmailAndPassword` osv.)
og de samme stier. Skærmene importerer kun fra `database/db.js`, så de ved ikke, om data
ligger på telefonen eller i Firebase.

Det betyder, at kunder og tatovører kun kan se hinandens bookinger og beskeder, hvis de
bruger den samme telefon. Til en test med rigtige brugere på hver deres telefon skal Firebase på.

