/* ============================================================
   ALLT INNEHÅLL PÅ SIDAN ÄNDRAR DU HÄR.

   Tänk på:
   - Text ska stå inom "citattecken".
   - Varje { ... } i en lista ska följas av ett kommatecken.
   - Filnamn måste stavas exakt likadant, även STORA och små
     bokstäver. Undvik å, ä, ö och mellanslag i filnamn.
   ============================================================ */

const INNEHALL = {

  namn: "Marlena Lindkvist",      // visas i menyn och webbläsarens flik
  rubrik: "@marender77",          // den stora texten på startsidan
  rubrikLank: "https://www.instagram.com/marender77/",   // dit den stora texten leder, "" = ingen länk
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
    { fil: "media/roller-skate-cycles.mp4", omslag: "media/roller-skate-cycles.jpg", titel: "Roller skate - Cycles render", beskrivning: "A pink roller skate with translucent purple wheels, turning among soap bubbles. The chassis was modelled in Autodesk Fusion, the boot in Blender, and the materials were made in Substance 3D Painter. Rendered in Cycles." },
    { fil: "media/roller-skate.mp4", omslag: "media/roller-skate.jpg", titel: "Roller skate", beskrivning: "Animation of a pink roller skate with purple wheels and a striped chevron, turning in the air among floating bubbles. The chassis was modelled in Autodesk Fusion, the boot in Blender, and the materials were made in Substance 3D Painter." },
    { fil: "media/robot-dog-playtime.mp4", omslag: "media/robot-dog-playtime.jpg", titel: "Robot dog - Playtime", beskrivning: "Short animation of a robot dog that spots a bouncing red ball, sneaks up on it and nudges it away with its nose, tail wagging.", program: "Blender (Eevee)" },
    // { fil: "media/min-bild.jpg", titel: "My image", beskrivning: "Short description.", program: "Blender" },
    // { fil: "https://youtu.be/VIDEO-ID", titel: "My showreel", program: "Blender" },
  ],


  /* ---------- TESTER ----------
     Lägg varje test i en egen mapp i mappen tester,
     med en index.html som startar det.                          */
  testerText: "Small programs and experiments you can run right here.",
  tester: [
    { titel: "Rotating cube", fil: "tester/roterande-kub/index.html", beskrivning: "Change the speed and size with the sliders." },
  ],


  /* ---------- SKILLS ----------
     Exempel! Behåll bara det du faktiskt kan.
     bilder:  valfritt bildspel under en färdighet. Lägg bilder och
              filmer i mappen media, de visas i samma ordning som här.   */
  skillsText: "",
  skills: [
    { grupp: "3D", lista: [
      { namn: "Modelling", text: "I am often drawn to modelling things with organic shapes.", bilder: [
        { fil: "media/robot-dog-model-2.jpg", titel: "Robot dog, finished model" },
        { fil: "media/robot-dog-wireframe-2.jpg", titel: "Robot dog, wireframe" },
        { fil: "media/robot-dog-turntable.mp4", omslag: "media/robot-dog-turntable.jpg", titel: "Robot dog, turntable", beskrivning: "Turntable of a playful robot dog, ready to pounce on its red ball.", program: "Blender" },
        { fil: "media/hawaii-turntable.mp4", omslag: "media/hawaii-turntable.jpg", titel: "Diorama - Tropical island", beskrivning: "Turntable of a tropical island diorama inside a box frame, with palm trees, colourful birds, a crab and starfish in warm evening light.", program: "Blender" },
      ] },
      { namn: "Texturing" },
      { namn: "Lighting and rendering" },
      { namn: "Animation" },
      { namn: "3D scanning" },
    ]},
    { grupp: "Software", lista: [
      { namn: "Photoshop" },
      { namn: "Blender" },
      { namn: "Substance 3D Painter" },
      { namn: "Substance 3D Designer" },
      { namn: "Substance 3D Stager" },
      { namn: "After Effects" },
      { namn: "Autodesk Fusion" },
      { namn: "AI", text: "I use Claude, ChatGPT and Gemini as tools for learning new things, and for making quick images and animations when needed. I also built this website with the help of Claude." },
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
