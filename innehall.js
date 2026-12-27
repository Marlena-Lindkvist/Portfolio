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
  yrke: "3D artist",
  presentation: "3D artist. Here are images and films I have created during my studies.",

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
    { fil: "media/hawaii-turntable.mp4", omslag: "media/hawaii-turntable.jpg", titel: "Diorama - Tropical island", beskrivning: "Turntable of a tropical island diorama inside a box frame, with palm trees, colourful birds, a crab and starfish in warm evening light.", program: "Blender" },
    { fil: "media/exempel-1.jpg", titel: "Example image 1", beskrivning: "Replace with your own image." },
    { fil: "media/exempel-2.jpg", titel: "Example image 2", beskrivning: "Replace with your own image." },
    { fil: "media/exempel-film.mp4", titel: "Example film", beskrivning: "Replace with your own film." },
    { fil: "media/exempel-3.jpg", titel: "Example image 3", beskrivning: "Replace with your own image." },
    { fil: "media/exempel-4.jpg", titel: "Example image 4", beskrivning: "Replace with your own image." },
    // { fil: "https://youtu.be/VIDEO-ID", titel: "My showreel", program: "Blender" },
  ],


  /* ---------- TESTER ----------
     Lägg varje test i en egen mapp i mappen tester,
     med en index.html som startar det.                          */
  testerText: "Small programs and experiments you can run right here.",
  tester: [
    { titel: "Rotating cube", fil: "tester/roterande-kub/index.html", beskrivning: "An example test. Change the speed and size with the sliders." },
  ],


  /* ---------- SKILLS ----------
     Exempel! Behåll bara det du faktiskt kan.                   */
  skillsText: "",
  skills: [
    { grupp: "3D", lista: [
      { namn: "Modelling", text: "Example text: describe what you usually model." },
      { namn: "Texturing", text: "Example text: describe how you work with materials." },
      { namn: "Lighting and rendering" },
      { namn: "Animation" },
    ]},
    { grupp: "Software", lista: [
      { namn: "Blender" },
    ]},
  ],


  /* ---------- EGNA SIDOR ----------
     Varje sida du lägger till här får en egen länk i menyn.
     Ta bort // framför raderna för att prova.                   */
  sidor: [
    // { titel: "About me", html: `
    //   <p>Write about yourself here.</p>
    //   <img src="media/portratt.jpg" alt="Portrait">
    // ` },
  ],

};
