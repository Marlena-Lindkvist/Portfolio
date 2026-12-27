/* ============================================================
   ALLT INNEHÅLL PÅ SIDAN ÄNDRAR DU HÄR.

   Tänk på:
   - Text ska stå inom "citattecken".
   - Varje { ... } i en lista ska följas av ett kommatecken.
   - Filnamn måste stavas exakt likadant, även STORA och små
     bokstäver. Undvik å, ä, ö och mellanslag i filnamn.
   ============================================================ */

const INNEHALL = {

  namn: "Marlena Lindkvist",
  yrke: "3D-grafiker",
  presentation: "3D-grafiker. Här är bilder och filmer som jag har skapat under min utbildning.",

  // Visas längst ner på sidan. Lämna "" om du inte vill visa e-post.
  epost: "",
  lankar: [
    // { namn: "ArtStation", url: "https://www.artstation.com/ditt-namn" },
  ],


  /* ---------- PORTFOLIO ----------
     Lägg filen i mappen media och kopiera sedan en rad här.
     fil:          bild (jpg, png, webp), film (mp4, webm)
                   eller en länk till YouTube eller Vimeo
     titel:        visas under bilden
     beskrivning:  valfri, visas när man öppnar verket
     program:      valfri, till exempel "Blender"
     omslag:       valfri stillbild för en film                  */
  portfolio: [
    { fil: "media/exempel-1.jpg", titel: "Exempelbild 1", beskrivning: "Byt ut mot en egen bild." },
    { fil: "media/exempel-2.jpg", titel: "Exempelbild 2", beskrivning: "Byt ut mot en egen bild." },
    { fil: "media/exempel-film.mp4", titel: "Exempelfilm", beskrivning: "Byt ut mot en egen film." },
    { fil: "media/exempel-3.jpg", titel: "Exempelbild 3", beskrivning: "Byt ut mot en egen bild." },
    { fil: "media/exempel-4.jpg", titel: "Exempelbild 4", beskrivning: "Byt ut mot en egen bild." },
    // { fil: "https://youtu.be/VIDEO-ID", titel: "Min showreel", program: "Blender" },
  ],


  /* ---------- TESTER ----------
     Lägg varje test i en egen mapp i mappen tester,
     med en index.html som startar det.                          */
  testerText: "Små program och experiment som du kan köra direkt här.",
  tester: [
    { titel: "Roterande kub", fil: "tester/roterande-kub/index.html", beskrivning: "Exempel på ett test. Ändra fart och storlek med reglagen." },
  ],


  /* ---------- SKILLS ----------
     Exempel! Behåll bara det du faktiskt kan.                   */
  skillsText: "",
  skills: [
    { grupp: "3D", lista: [
      { namn: "Modellering", text: "Exempeltext: beskriv vad du brukar modellera." },
      { namn: "Texturering", text: "Exempeltext: beskriv hur du arbetar med material." },
      { namn: "Ljussättning och rendering" },
      { namn: "Animation" },
    ]},
    { grupp: "Program", lista: [
      { namn: "Blender" },
    ]},
  ],


  /* ---------- EGNA SIDOR ----------
     Varje sida du lägger till här får en egen länk i menyn.
     Ta bort // framför raderna för att prova.                   */
  sidor: [
    // { titel: "Om mig", html: `
    //   <p>Skriv om dig själv här.</p>
    //   <img src="media/portratt.jpg" alt="Porträtt">
    // ` },
  ],

};
