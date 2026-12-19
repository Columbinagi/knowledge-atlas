<!-- content/更新日志-en.md —— 产品总日志的英文镜像（2026-11-14 分层后）
     Mirrors content/更新日志.md entry by entry; order must match exactly (date + same-day ordinal).
     Format follows engineering/lib-md.mjs parseChangelogMd. No Chinese characters in titles or bullets.
     2026-11-14 之前本产品只有「新能源汽车知识图鉴」一部：未标注归属的条目均属该部。
     Content entries in the multi-atlas era are prefixed with their atlas name in brackets. -->


## 2026-12-18
### Search now covers full card text and ranks results by relevance
- Search now matches the text of each card, including engineering requirements, explanations and notes, not only names, summaries or section headings; a phrase found only in the body text now locates its card
- Results show name matches first, then summary matches, then body-text matches; within a band, better matches come first, so a card that merely mentions a subject in passing no longer outranks a card about it
- Pinyin initials and small typo tolerance are tried only when there is no literal match, reducing unrelated hits; search still stays within the atlas you have open
- The single-file edition and the online edition split by topic use the same search and ranking rules

### Engineering requirements in the Materials Atlas now separate by material and switch by application
- Engineering drawing requirements for each material in the Materials Atlas are now compiled separately by material ID instead of one broad reference passage; switch between applicable scenarios such as castings and machined parts on the card to see the corresponding requirements
- General entries are always shown together with the currently selected scenario; opening another card or switching the interface language returns to that material's first applicable scenario
- Copy current requirements copies only the heading, general entries and entries for the selected scenario, numbered 1., 2., 3. without Markdown markers
- All 923 Chinese and all 923 English material cards provide this view; entries and standards citations were checked against each material and process so that inapplicable standards are no longer listed as its basis

### Materials Atlas requirements are now ready-to-use acceptance clauses
- All 923 material IDs in Chinese and English were rewritten clause by clause: general entries state only requirements common to every applicable scenario, and scenario entries give requirements you can apply for that process; textbook explanations, selection comparisons, repeated clauses and vague notes were removed
- Clauses use clear acceptance wording and no longer defer to the drawing, agreement or a later decision; each states its object, condition and acceptance criterion, and Chinese and English match one to one
- The on-screen heading and the copied text now carry the material name in the current language: Engineering drawing requirements - {name} in English and the matching Chinese heading, so a pasted block identifies its material; copying still includes general entries plus the selected scenario only

## 2026-12-17
### Engineering drawing requirements in the Materials Atlas now appear in a numbered reference box with one-click copy
- In all 921 Chinese and all 921 English cards of the Materials Atlas, the engineering drawing requirements section now appears in a dedicated box, with headings unchanged in their original wording (including existing English capitalisation and wording variants). Items are numbered 1., 2., 3. in source order with bold item names, and the raw dash and asterisk markers are no longer shown; backticks in the source text of two English cards are shown as ordinary text without changing the wording
- A Copy button in the top-right corner copies the current-language heading, numbered items and note in one click; its label follows the interface language
- The wording, values and standards are unchanged; notes remain unnumbered, and other body sections and cards without this section are unaffected

## 2026-12-14
### Fixed intermittent unresponsiveness when switching language or opening an atlas
- Switching back to Chinese while English content is loading now keeps the interface in Chinese and no longer reverts to English automatically
- Clicking an atlas card on the home page immediately after switching to English now opens the atlas reliably instead of intermittently remaining on the home page
- The opening method and behaviour of the single-file edition remain unchanged

## 2026-12-12
### Mobile control touch targets optimised
- On mobile (narrow screens ≤560 px), the tappable area of 11 types of controls, including search, topic switching, favourites, flip and comparison, is increased to at least 44 px, with no change to the visual design or desktop layout
- When chunked content fails to load, the retry option in the notice bar now directly resends the request (previously a page refresh was required)

## 2026-12-10
### Term references in detail pages and elsewhere now display term names
- In the detail body, Key points, Usage, Distinctions headings, notes under What to learn next, source names under References, step notes in Where it sits in the flow, Prompt for AI, quiz explanations, and list rows in search results and Quick preview, term references no longer appear as raw `[[term-id]]` markers and display the name of the referenced term directly
- In detail body sections, Prompt for AI, Distinctions headings, step notes in Where it sits in the flow, quiz explanations, and unlinked source names under References, references are displayed as clickable term names that navigate to the corresponding term
- In notes under What to learn next, list rows in search results and Quick preview, and linked source names under References, references are displayed as plain text without an additional nested link, since these positions are already clickable
- Content copied by the Prompt for AI copy button now matches what is displayed on the page and no longer contains raw markers
- References to terms that do not exist in the current atlas are still displayed as plain text showing the id, without navigating to another atlas
- Applies to both the Chinese and English interfaces; overview pages, self-test flashcards and term comparison remain unchanged

## 2026-12-10
### [Craft Knowledge Atlas] Design notes in figures of English cards now written in English
- The Chinese design notes in the figures of four English cards have been rewritten in English; page display is unchanged

## 2026-12-10
### [Materials Atlas] Figure labels in three English cards translated
- The Chinese in the bottom row of the figures in the PPS fibre, PCL and asbestos-free gasket English cards has been translated into English

## 2026-12-10
### [Electric Machines Atlas] Demo steps in two English-volume cards translated
- The four main-flow steps in the English versions of the motor shaft and shaft extension cards have been changed from Chinese to English, consistent with other English cards
- The two Chinese section names quoted in the guide card have been replaced with the actual names used in the English interface

## 2026-12-10
### [NEV Knowledge Atlas] Section reference in an English card now uses the actual English name
- In the English demo annotation of the test and validation role card, the section reference for Prompt for AI now uses the actual name from the English interface

## 2026-12-08
### v1.10.0 Five atlases complete: all 1,559 cards across the site paired one to one in Chinese and English
- The English volume of the Materials Knowledge Atlas is completed for all 924 cards; across the five atlases, all 1,559 cards are now paired one to one in Chinese and English
- In the NEV atlas, text-heavy passages in 11 cards are converted into figures (drive and motor topics)
- Self-test flashcards now use a question-on-the-front, definition-on-the-back format, clearly separating questions from answers
- Opening Changelog from the home page now stays on the collection changelog and no longer jumps to an individual atlas
- Card data is now parsed on demand rather than all at once, improving page load speed
- The single-file size limit has been raised, reserving room for future content expansion

## 2026-12-08
### Term references on the back of self-test flashcards now display term names
- After a self-test card is flipped to the back, term references in the answer no longer appear as raw `[[term-id]]` markers and display the name of the referenced term directly
- The back remains plain text with no clickable links added; applies to both the Chinese and English interfaces
- The card front, progress, flip button, Got it / Not yet assessment and end-of-round restart remain unchanged

## 2026-12-08
### [Materials Atlas] Less-than signs normalised and English translations completed in figures of three cards
- In one card each from Composites, Rubbers and Elastomers, and Ceramics and Glass, the less-than signs in figures are normalised, with no change to page rendering
- Two remaining Chinese fragments in the English figures are now translated into English (fire class, micron grade)

## 2026-12-08
### [Materials Atlas] Metals English volume online (201 cards)
- English versions of cards 100–494 (201 cards) are online, located in the English knowledge base for the Metals topic under `content/` in atlas `mat`
- English cards are translation-only derivatives: Chinese card body text, figures and metadata are unchanged; values, grade designations, standard numbers and cross-link ids are preserved token by token
- New terms for this topic are backfilled into the glossary (§4), including hardenability, tempered sorbite and anisotropy; English figure review reports 0 hard failures

## 2026-12-08
### [Materials Atlas] Plastics English volume online (182 cards)
- English versions of cards 500–886 (182 cards) are online, located in the English knowledge base for the Plastics topic under `content/` in atlas `mat`
- English cards are translation-only derivatives: Chinese card body text, figures and metadata are unchanged; values, grade designations, standard numbers and cross-link ids are preserved token by token
- New terms for this topic are backfilled into the glossary (§4), including weld lines, fibre floating, compressive modulus and limiting oxygen index; English figure review reports 0 hard failures

## 2026-12-08
### [Materials Atlas] Functional and specialty materials English volume online (162 cards)
- English versions of cards 1700–2014 (162 cards) are online, located in the English knowledge base for the Functional and Specialty Materials topic under `content/` in atlas `mat`
- English cards are translation-only derivatives: Chinese card body text, figures and metadata are unchanged; values, grade designations, standard numbers and cross-link ids are preserved token by token
- New terms for this topic are backfilled into the glossary (§4); English figure review reports 0 hard failures

## 2026-12-08
### [Materials Atlas] Natural and building materials English volume online (102 cards)
- English versions of cards 1500–1688 (102 cards) are online, located in the English knowledge base for the Natural and Building Materials topic under `content/` in atlas `mat`
- English cards are translation-only derivatives: Chinese card body text, figures and metadata are unchanged; values, grade designations, standard numbers and cross-link ids are preserved token by token
- New terms for this topic are backfilled into the glossary (§4); English figure review reports 0 hard failures

## 2026-12-08
### [Materials Atlas] Ceramics and glass English volume online (94 cards)
- English versions of cards 1100–1298 (94 cards) are online, located in the English knowledge base for the Ceramics and Glass topic under `content/` in atlas `mat`
- English cards are translation-only derivatives: Chinese card body text, figures and metadata are unchanged; values, grade designations, standard numbers and cross-link ids are preserved token by token
- New terms for this topic are backfilled into the glossary (§4); English figure review reports 0 hard failures

## 2026-12-08
### [Materials Atlas] Rubbers and elastomers English volume online (93 cards)
- English versions of cards 900–1078 (93 cards) are online, located in the English knowledge base for the Rubbers and Elastomers topic under `content/` in atlas `mat`
- English cards are translation-only derivatives: Chinese card body text, figures and metadata are unchanged; values, grade designations, standard numbers and cross-link ids are preserved token by token
- New terms for this topic are backfilled into the glossary (§4), including vulcanisation, foaming and adhesives

## 2026-12-08
### [Materials Atlas] Composites English volume online (89 cards)
- English versions of cards 1300–1468 (89 cards) are online, located in the English knowledge base for the Composites topic under `content/` in atlas `mat`
- English cards are translation-only derivatives: Chinese card body text, figures and metadata are unchanged; values, grade designations, standard numbers and cross-link ids are preserved token by token
- New terms for this topic are backfilled into the glossary (§4), including sandwich cores, prepreg, pultrusion and weaving

## 2026-12-08
### [Materials Atlas] Materials atlas overview English volume online (1 card)
- The English version of card 010-overview is online; its English title is Overview, and the demo annotation is written as a single short paragraph following the overview-card convention
- The Chinese overview card is unchanged; the English volume is merged automatically by id

## 2026-12-06
### Changelog entry and term cross-link fixes
- Clicking Changelog from the home page now stays on the five-atlas collection changelog and no longer enters an individual atlas
- The top bar of the collection changelog now retains only the Changelog entry and no longer shows entries to individual atlases
- Term references in the collection changelog are displayed as plain text and no longer navigate to the wrong atlas; cross-links within each atlas changelog remain clickable

## 2026-12-06
### Self-test flashcard question-and-answer area redesigned
- The front of a self-test card is now an explicit question (e.g. "What is the drive system?") rather than a single term
- The back uses the term definition as the answer, labelled Answer; the original scenario question moves below labelled Scenario and is no longer treated as the answer
- A new Flip to see answer button is added (it changes to See question after flipping); clicking the card or pressing Space / Enter to flip remains unchanged
- The Question / Answer labels are enlarged and coloured, synchronised across the Chinese and English interfaces; cards with long answers expand automatically without in-card scrolling (extremely long English answers may still scroll within the card)

## 2026-12-06
### [NEV Knowledge Atlas] Body figures added to drive-term cards
- The Reducer card adds a comparison chart of the usable speed ranges of an engine and a motor; the opening paragraph of "Why one gear is enough" is trimmed
- The Motor Controller card adds a flow diagram of six PWM switches synthesising a sine wave; two paragraphs of "How DC becomes three-phase AC" are trimmed
- The PMSM card adds a three-column grouping diagram of the three automotive constraints; three paragraphs of "Automotive constraints" are trimmed
- The SiC card adds a two-column comparison diagram of the two loss accounts, conduction and switching; the opening paragraph of "The two loss accounts" is trimmed
- The Axial Flux card adds a bar chart of power-density definitions; the final two paragraphs of "The 2026 mass-production inflection" are trimmed
- The Multi-in-One Drive card adds a grouping diagram of assessment targets; the opening paragraph of "Assessment targets" is trimmed
- The Oil-Cooled Motor card adds a 2×2 longitudinal-section comparison diagram of four oil paths; the opening paragraph of "How oil reaches the hot spots" is trimmed
- The Hairpin Motor card adds a three-step chain flow diagram from slot fill rate to continuous power; three paragraphs of "The three-step chain" are trimmed
- The Motor Evaluation Metrics card adds a matrix diagram of four power-density definitions; the opening paragraph of "Power density" is trimmed
Includes: reducer, hairpin-motor, motor-evaluation, multi-in-one-drive, oil-cooled-motor, axial-flux-motor, sic-mosfet, pmsm, motor-controller

## 2026-12-05
### Unified layout for overview pages
- Across all five overview pages, content width is unified from top to bottom, the layout is changed to two columns, and the right-hand visual is rebuilt
- The overview diagrams of all five atlases are redrawn to a unified specification, with consistent captions and structure

## 2026-12-04
### [NEV Knowledge Atlas] Body figures added to two term cards
- The AC Induction Motor card adds a five-step flow diagram of the induction principle; the opening paragraph of the "Slip" section is trimmed
- The Efficiency Map card adds a scatter plot of operating-point locations; the opening paragraph of "Where operating points land on the map" is trimmed
Includes: induction-motor, efficiency-map

## 2026-12-03
### Reduced atlas startup and first-screen load time
- All card bodies are no longer parsed at once at startup; a lightweight index is loaded first and opened cards are read on demand, significantly shortening the wait before the home page appears (measured: main-thread blocking reduced by about 60%, first-screen visibility about 20% faster)
- Search, card browsing, favourites, Chinese/English switching and changelog browsing remain unchanged; existing links remain valid

## 2026-12-02
### [Materials Atlas] Materials atlas close-out mini-batch: body text fixes for 4 cards
- The body text of 1799-ar-waveguide is expanded to 1,910 Chinese characters (1,500–2,000 band): three sections are added ("Geometric optical waveguides: the non-diffractive alternative", "The light engine is the other half", and "The triangle of eye box, field of view and thickness"), plus one usage scenario (remote-assistance glasses for industry, logistics and medical care)
- In 680-pc-pbt, ratio figures lost during the previous batch's rewrite are restored: the ratio band "40/60 to 80/20" is written back into the body text
- 906-nbr and 908-hnbr each receive substantive additions to exceed 1,500 Chinese characters: NBR adds the gas-barrier and electrical-insulation properties, both originating from the polarity of the nitrile group, and HNBR adds the explanation that ozone resistance is an intrinsic property of the saturated backbone and does not depend on protective systems
- Additions only, no removals: all original values, standard numbers, cross-links and qualifiers are retained; the figure SVG, one-liner, demo annotation, composition structure, quiz, What to learn next, References and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Materials atlas overview body text expanded (1 card, whole-atlas close-out)
- The body text of overview card 010-overview is expanded to 1,500–2,000 Chinese characters, adding four sections ("What this atlas covers / How to read it / Topic list / Where to start") and a new "Common lookup examples" section
- With this, body text expansion is complete for all 924 cards in the atlas: Metals 201, Plastics 182, Functional and Specialty Materials 162, Natural and Building Materials 102, Ceramics and Glass 94, Rubbers and Elastomers 93, Composites 89, Overview 1
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next and References are unchanged

## 2026-12-02
### [Materials Atlas] Composites body text expanded (batch 4, 20 cards, topic close-out)
- The final 20 Composites cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: metal composite panels and composite pipes, carbon-fibre and quartz-fibre products, composite products and engineering applications
- Cards involved: 1428-stainless-honeycomb-panel, 1430-psp-pipe, 1432-lined-steel-pipe, 1434-composite-copper-foil, 1436-retort-pouch, 1438-cf-preform, 1440-cf-bike-frame, 1444-frp-boat, 1446-pitch-cf, 1448-quartz-fiber, 1450-cf-racket, 1452-composite-armor, 1454-frp-cooling-tower, 1456-frp-skylight, 1458-aramid-ud, 1460-frp-deck, 1462-composite-sleeper, 1464-cipp-liner, 1466-gcl, 1468-stone-honeycomb-panel
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Composites body text expanded (batch 3, 30 cards)
- 30 Composites cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: composite panels and pipes, fibre-reinforced concrete, geotechnical and waterproofing materials, foam and honeycomb core materials
- Cards involved: 1370-clad-plate, 1372-sfrc, 1374-grc, 1376-cfrp-sheet, 1378-geogrid, 1380-membrane-fabric, 1382-phenolic-laminate, 1384-alu-plastic-pipe, 1386-ceramic-lining, 1388-frp-grating, 1390-paper-honeycomb, 1392-polymer-concrete, 1394-seismic-bearing, 1396-alumina-fiber, 1398-phenolic-duct, 1400-pet-foam-core, 1402-pvc-foam-core, 1404-pmi-foam-core, 1406-frp-tank, 1408-frp-septic-tank, 1410-smc-water-tank, 1412-frp-stack, 1414-frp-bolt, 1415-frp-leaf-spring, 1416-composite-manhole, 1420-acsr, 1422-geotextile, 1423-drainage-board, 1424-nomex-honeycomb, 1426-pp-honeycomb-panel
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Composites body text expanded (batch 2, 30 cards)
- 30 Composites cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: metal and ceramic matrices, prepregs and moulding compounds, pultruded and wound products, sandwich structures
- Cards involved: 1314-mmc, 1316-cfc, 1318-wpc, 1320-prepreg, 1321-multiaxial-fabric, 1322-smc, 1324-bmc, 1326-cfrtp, 1328-flax-composite, 1330-csic, 1332-braided-composite, 1334-copv, 1336-wind-blade, 1338-accc, 1340-ballistic-plate, 1342-fiberglass-mesh, 1344-pultrusion, 1345-pv-frame, 1346-gmt, 1348-lft, 1350-composite-insulator, 1352-gfrp-rebar, 1354-frp-pipe, 1356-balsa-core, 1358-sic-fiber, 1360-hybrid-composite, 1362-corrugated-board, 1364-fml, 1366-grinding-wheel, 1368-alu-honeycomb-panel
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Composites body text expanded (batch 1, 9 cards)
- 9 Composites cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: fibre and matrix combinations, sandwich and honeycomb structures
- Cards involved: 1300-cfrp, 1301-cfrp-roller, 1302-gfrp, 1303-radome-composite, 1304-aramid, 1306-basalt-fiber, 1308-cmc, 1310-honeycomb, 1312-foam-sandwich
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Rubbers and elastomers body text expanded (batch 4, 21 cards, topic close-out)
- The final 21 Rubbers and Elastomers cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: tapes and foaming, tyres and transmission belts, rubber compounding ingredients and reprocessing
- Cards involved: 1040-fepm, 1042-evm, 1044-ssbr, 1046-cpu-elastomer, 1048-cloth-tape, 1050-double-sided-tape, 1052-packing-tape, 1054-epdm-sponge, 1056-neoprene-foam, 1058-latex-foam, 1060-oring, 1062-tire, 1063-retread-tire, 1064-v-belt, 1066-rubber-antioxidant, 1068-zinc-oxide, 1070-silane, 1072-petroleum-resin, 1074-epdm-granule, 1076-rubber-floor, 1078-vulcanization-accelerator
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Rubbers and elastomers body text expanded (batch 3, 30 cards)
- 30 Rubbers and Elastomers cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: latex and blends, vibration-damping and sealing products, adhesives
- Cards involved: 982-sbr-latex, 984-powder-nbr, 986-nbr-pvc, 988-sebs, 990-polyurea, 992-cord-fabric, 994-cr-latex, 996-ceramifiable-silicone, 998-high-styrene-resin, 1000-anti-vibration, 1001-marine-fender, 1002-rubber-seal-strip, 1004-conveyor-belt, 1006-hydraulic-hose, 1008-rubber-roller, 1010-butyl-stopper, 1012-nbr-glove, 1014-waterstop, 1016-butyl-damping, 1018-rubber-expansion-joint, 1020-ebonite, 1022-medical-silicone-tube, 1024-air-spring, 1026-butyl-seal-tape, 1028-oil-seal, 1030-swelling-rubber, 1032-structural-adhesive, 1034-hotmelt, 1036-cyanoacrylate, 1038-asbestos-free-gasket
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Rubbers and elastomers body text expanded (batch 2, 30 cards)
- 30 Rubbers and Elastomers cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: polyurethane and thermoplastic elastomers, specialty rubbers, latex and compounding ingredients
- Cards involved: 924-au, 925-pu-screen, 926-csm, 928-ffkm, 930-eco, 932-cm, 934-xnbr, 936-polysulfide, 938-tpee, 940-halobutyl, 942-ir, 944-reclaimed-rubber, 946-sponge-rubber, 948-sbs, 950-conductive-rubber, 952-latex, 954-rtv, 956-lsr, 958-nbr-latex, 960-carbon-black, 962-white-silica, 964-pib, 966-aem, 968-sis, 970-htpb, 972-enr, 974-gutta-percha, 976-chlorinated-rubber, 978-rubber-magnet, 980-crumb-rubber
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Rubbers and elastomers body text expanded (batch 1, 12 cards)
- 12 Rubbers and Elastomers cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: grade series of general-purpose and specialty rubbers, oil and temperature resistance, vulcanisation systems
- Cards involved: 900-nr, 902-sbr, 904-br, 906-nbr, 908-hnbr, 910-acm, 912-epdm, 914-cr, 916-vmq, 918-fkm, 920-fvmq, 922-iir
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Ceramics and glass body text expanded (batch 4, 16 cards, topic close-out)
- The final 16 Ceramics and Glass cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: kiln furniture and refractories, ceramic substrates and filtration, glass deep processing
- Cards involved: 1258-insulating-brick, 1260-nsic, 1261-ceramic-roller, 1262-white-alundum, 1263-zirconia-alundum, 1264-ar-glass, 1266-dpf, 1268-kaolin, 1270-ceramic-pervious-brick, 1272-zisha, 1274-ceramic-cartridge, 1276-ceramic-membrane, 1278-ceramic-random-packing, 1279-heat-storage-ball, 1280-amb-substrate, 1298-tgv-substrate
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Ceramics and glass body text expanded (batch 3, 30 cards)
- 30 Ceramics and Glass cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: refractory and kiln materials, electronic and magnetic ceramics, abrasives and precision ceramics, optical glass
- Cards involved: 1196-uhtc, 1198-batio3, 1200-spinel, 1202-mgo-c-brick, 1204-fireclay-brick, 1206-silica-brick, 1208-azs-brick, 1210-nizn-ferrite, 1212-enamel, 1214-machinable-glass-ceramic, 1216-calcium-aluminate-cement, 1218-zircon-silicate-bead, 1220-fused-silica-ceramic, 1222-alumina-grinding-ball, 1224-honeycomb-substrate, 1226-optical-glass, 1228-bone-china, 1232-cast-basalt, 1234-brown-alundum, 1236-garnet-abrasive, 1238-ferrule-ceramic, 1240-si3n4-ball, 1242-b4c-armor, 1244-ultra-clear, 1246-fire-glass, 1248-microwave-dielectric, 1250-ceramic-knife, 1252-alumina-substrate, 1254-mch, 1256-mg-brick
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Ceramics and glass body text expanded (batch 2, 30 cards)
- 30 Ceramics and Glass cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: structural ceramics and refractories, electronic ceramics, functional glass and deep processing
- Cards involved: 1136-b4c, 1138-yag-ceramic, 1140-glass-microsphere, 1142-ceramic-tile, 1144-sanitary-ware, 1146-high-alumina-brick, 1148-castable-refractory, 1150-quartz-crucible, 1152-bio-zro2, 1154-ysz, 1156-zno-varistor, 1158-mlcc, 1160-ntc, 1162-ptc, 1164-insulated-glass, 1166-low-e-glass, 1168-vacuum-glass, 1170-bn, 1172-laminated-glass, 1174-corundum-brick, 1176-ceramic-fiber-blanket, 1178-zirconia-bead, 1180-ceramic-foam, 1182-electrical-porcelain, 1184-glazed-tile, 1186-molecular-sieve, 1188-smart-glass, 1190-gas-sensor-ceramic, 1192-bioactive-glass, 1194-chem-strengthened-glass
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Ceramics and glass body text expanded (batch 1, 18 cards)
- 18 Ceramics and Glass cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: structural ceramics, electronic ceramics, glass types and tempering
- Cards involved: 1100-al2o3, 1102-zro2, 1104-sic, 1106-si3n4, 1108-sialon, 1110-pzt, 1112-mnzn, 1114-ltcc, 1116-soda-lime-glass, 1118-borosilicate-glass, 1120-quartz-glass, 1122-tempered-glass, 1124-glass-ceramic, 1126-bulletproof-glass, 1128-aln, 1130-mullite, 1132-cordierite, 1134-zta
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Natural and building materials body text expanded (batch 4, 12 cards)
- The final 12 Natural and Building Materials cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: floor coatings, flame retardance and fire protection, fly ash and grouting materials, pre-insulated pipes
- Cards involved: 1671-heavy-duty-coating, 1672-preserved-wood, 1674-melamine-faced-board, 1676-aluminum-panel, 1678-stone-paint, 1680-latex-paint, 1681-mineral-paint, 1682-intumescent-paint, 1683-firestop, 1684-fly-ash, 1686-grouting-material, 1688-preinsulated-pipe
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Natural and building materials body text expanded (batch 3, 30 cards)
- 30 Natural and Building Materials cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: lightweight panels and ceilings, flooring, roofing and exterior wall cladding, waterproofing and floor systems
- Cards involved: 1616-mgo-board, 1618-sandwich-panel, 1620-resin-tile, 1622-tpo-membrane, 1624-epdm-membrane, 1626-spc-floor, 1627-pp-sport-floor, 1628-ceramsite, 1629-proppant, 1630-alc-panel, 1632-light-steel-keel, 1634-uhpc, 1636-hollow-block, 1638-laminate-flooring, 1640-mineral-fiber-board, 1642-aluminum-ceiling, 1644-diatom-mud, 1646-culture-stone, 1647-mcm, 1648-foam-concrete, 1650-thermal-break-alu, 1652-asphalt-shingle, 1654-color-steel-tile, 1656-terra-cotta-panel, 1660-self-adhered-membrane, 1662-pu-waterproof, 1664-pce-superplasticizer, 1666-self-leveling, 1668-wall-putty, 1670-epoxy-flooring
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Natural and building materials body text expanded (batch 2, 30 cards)
- 30 Natural and Building Materials cards have body text expanded to 1,500–2,000 Chinese characters per card; topics: engineered and natural stone, waterproofing and sealing, cement mortar and insulation, asphalt and fibres
- Cards involved: 1560-sintered-slab, 1562-engineered-quartz, 1564-sbs-membrane, 1566-silicone-sealant, 1568-hpc, 1570-pvc-floor, 1572-acp, 1574-pervious-concrete, 1575-sand-pervious-brick, 1576-ms-sealant, 1578-cement, 1580-mortar, 1582-lime, 1584-gypsum-plaster, 1586-expanded-perlite, 1588-foam-glass, 1590-terrazzo, 1592-tile-adhesive, 1594-cork, 1596-road-asphalt, 1597-rubber-asphalt, 1598-js-waterproof, 1600-polyester-fiber, 1602-nylon-fiber, 1604-spandex, 1606-viscose, 1608-acrylic-fiber, 1610-pp-fiber, 1612-clt, 1614-recombined-bamboo
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Natural and building materials body text expanded (batch 1, 30 cards)
- 30 Natural and Building Materials cards have body text expanded to 1,500–2,000 Chinese characters per card (from about 1,100 Chinese characters per card); topics: material types and grades, key indicators, construction details and selection comparison
- Cards involved: 1500-hardwood-softwood, 1502-plywood, 1504-mdf, 1506-particleboard, 1508-bamboo, 1510-full-grain-leather, 1512-split-leather, 1514-bonded-leather, 1516-cotton-hemp, 1518-wool-silk, 1520-granite, 1522-marble, 1524-thermowood, 1526-glulam, 1528-lvl, 1530-osb, 1532-blockboard, 1534-gypsum-board, 1536-calcium-silicate-board, 1538-fiber-cement-board, 1540-aac-block, 1542-concrete, 1544-hrb400, 1546-pc-strand, 1548-porous-brick, 1550-glass-wool, 1552-rock-wool, 1554-rubber-insulation, 1556-xps, 1558-vip
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Functional and specialty materials body text expanded (batch 6, 24 cards)
- 24 Functional and Specialty Materials cards have body text expanded to 1,500–2,000 Chinese characters per card (from about 700–1,100 Chinese characters per card); topics: material mechanisms, key parameters, application landscape and selection criteria
- Cards involved: 1956-graphite-electrode, 1958-cerium-oxide, 1962-met-pp-film, 1976-mbr-membrane, 1978-am-metal-powder, 1980-high-purity-graphite, 1982-diamond-wire, 1984-ion-exchange-membrane, 1986-three-way-catalyst, 1988-nanocrystalline, 1990-pmia, 1992-enamelled-wire, 1994-tbc, 1996-carbon-brush, 1998-li-cu-foil, 1999-pv-ribbon, 2000-li-binder, 2002-li-conductive-agent, 2004-immersion-coolant, 2006-low-dk-glass-cloth, 2008-sealing-glass, 2010-cmp-pad, 2012-battery-shell-steel, 2014-anode-foil
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Functional and specialty materials body text expanded (batch 5, 15 cards)
- 15 Functional and Specialty Materials cards have body text expanded to 1,500–2,000 Chinese characters per card (from about 700 Chinese characters per card); topics: material mechanisms, key parameters, application landscape and selection criteria
- Cards involved: 1938-sap, 1940-pam, 1942-chitosan, 1944-flexible-graphite, 1946-bn-film, 1948-hepa, 1950-high-index-resin, 1952-mct, 1954-e-paper, 1964-heating-trace, 1966-heat-shrink-tubing, 1968-pi-film, 1970-cmp-slurry, 1972-leadframe, 1974-nanofiltration
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Functional and specialty materials body text expanded (batch 4, 36 cards)
- 36 Functional and Specialty Materials cards have body text expanded to 1,500–2,000 Chinese characters per card (from about 1,100 Chinese characters per card); topics: functional mechanisms, key parameters, application landscape and selection criteria
- Cards involved: 1868-bipolar-plate, 1870-sputtering-target, 1872-underfill, 1874-bonding-wire, 1876-diffusion-film, 1878-utg, 1880-mxene, 1882-mos2, 1884-vrf-electrolyte, 1886-tio2-photocatalyst, 1888-activated-carbon, 1890-sintered-silver, 1892-self-healing, 1894-nickel-foam, 1896-mof, 1898-activated-alumina, 1900-heat-pipe, 1902-vapor-chamber, 1904-dry-film, 1906-pof, 1908-ge-window, 1910-oca, 1912-al-plastic-film, 1914-mica-tape, 1916-rebco, 1918-agsn-contact, 1920-mcpcb, 1922-display-substrate-glass, 1924-cover-glass, 1926-liquid-cooling-plate, 1928-cbn, 1930-solder-paste, 1932-ic-substrate, 1933-abf-film, 1934-spherical-silica, 1936-high-purity-quartz
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Functional and specialty materials body text expanded (batch 3, 36 cards)
- 36 Functional and Specialty Materials cards have body text expanded to 1,500–2,000 Chinese characters per card (from about 1,100 Chinese characters per card); topics: functional mechanisms, key parameters, application landscape and selection criteria
- Cards involved: 1796-gan, 1798-optical-fiber, 1800-graphite-anode, 1802-ncm-ternary, 1804-solid-electrolyte, 1806-na-cathode, 1808-si-c-anode, 1810-quantum-dot, 1812-polarizer, 1814-inp, 1816-cdte-thin-film, 1818-hydroxyapatite, 1820-graphite-film, 1822-friction-material, 1824-hydrogel, 1826-silver-nanowire, 1828-nlo-crystal, 1830-chalcogenide-glass, 1832-zirconium-alloy, 1834-pv-glass, 1836-conductive-adhesive, 1838-antimicrobial-material, 1840-ablative-material, 1842-nanocellulose, 1844-high-entropy-alloy, 1846-biodegradable-magnesium, 1848-fullerene, 1850-pem, 1852-ro-membrane, 1854-dialysis-membrane, 1856-battery-al-foil, 1858-hard-carbon, 1860-lmfp, 1862-licoo2, 1864-ptc-catalyst, 1866-carbon-paper
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Functional and specialty materials body text expanded (batch 2, 36 cards)
- 36 Functional and Specialty Materials cards have body text expanded to 1,500–2,000 Chinese characters per card (from about 1,100 Chinese characters per card); topics: functional mechanisms, key parameters, application landscape and selection criteria
- Cards involved: 1728-hydrogen-alloy, 1730-smp, 1732-terfenol-d, 1734-mono-si, 1735-soi-wafer, 1736-gaas, 1738-sic-substrate, 1740-sapphire, 1742-ito, 1744-mr-fluid, 1746-cu-sma, 1748-damping-alloy, 1750-emi-shielding, 1752-silver-paste, 1753-silver-coated-copper, 1754-sac305, 1756-tim, 1758-yag-phosphor, 1760-scintillator, 1762-nd-yag, 1764-linbo3, 1766-emc, 1768-fr4, 1770-fccl, 1772-photoresist, 1774-oled-material, 1776-perovskite-pv, 1778-lfp, 1780-li-electrolyte, 1782-li-separator, 1784-wave-absorber, 1786-hard-ferrite, 1788-glow-pigment, 1790-edlc-carbon, 1792-molten-salt, 1794-liquid-crystal
- Only body bullet points, usage scenarios and common confusions are expanded; the figure SVG, one-liner, demo annotation, quiz, What to learn next, References and the engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Plastics body text expanded (batch 6, 22 cards)
- 22 Plastics cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: structure, properties, processing and material selection
- Cards covered: 836-jumbo-bag, 838-pet-strapping, 840-pc-hollow-sheet, 841-pp-formwork, 842-ptfe-tape, 844-plasticizer, 845-halogen-free-fr, 846-pmp, 847-plastic-antioxidant, 850-pvc-pipe, 852-poe-film, 854-pu-tube, 856-nylon-cable-tie, 858-pvc-electrical-tape, 860-aseptic-carton, 862-pvc-leather, 864-pu-leather, 866-lszh, 867-esd-plastic, 868-geocell, 884-vacuum-pouch, 886-mulch-film
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Functional and specialty materials body text expanded (batch 1, 14 cards)
- 14 Functional and specialty materials cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 1,100 characters per card); topics: functional mechanisms, key parameters, application landscape and selection criteria
- Cards covered: 1700-niti-sma, 1702-amorphous-alloy, 1704-aerogel, 1706-ferrofluid, 1708-pcm, 1710-thermoelectric, 1712-superconductor, 1714-graphene, 1716-cnt, 1718-liquid-metal, 1720-uhmwpe-fiber, 1722-aluminum-foam, 1724-synthetic-diamond, 1726-quartz-crystal
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Plastics body text expanded (batch 5, 36 cards)
- 36 Plastics cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: structure, properties, processing and material selection
- Cards covered: 746-cellulose-ether, 748-pfa-pipe, 750-ptt, 752-hdpe-geomembrane, 753-pe-pp-membrane, 754-tpu-coated-fabric, 756-silicone-glass-cloth, 758-eps-ornament, 760-bopa, 762-eva-encapsulant, 764-petg-sleeve, 768-pvc-profile, 770-pai, 772-pbi, 774-pctfe, 776-eaa, 778-parylene, 780-par, 782-pvc-o, 788-pga, 790-ppc, 792-starch-blend, 806-breathable-film, 808-vapor-barrier, 810-release-film, 812-protective-film, 814-cpp-film, 818-vmpet, 820-xpe, 822-pcr-plastic, 824-eva-foam, 826-pof-shrink, 828-retroreflective, 830-masterbatch, 832-melamine-foam, 834-cling-wrap
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Plastics body text expanded (batch 4, 36 cards)
- 36 Plastics cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: structure, properties, processing and material selection
- Cards covered: 674-pp-honeycomb-board, 676-mbs, 678-ppo-pa, 680-pc-pbt, 682-pa56, 684-pct, 686-pen, 688-bopet, 690-bopp, 692-pvdc, 694-pvf, 696-eptfe, 698-pps-fiber, 700-thermal-plastic, 702-sla-resin, 704-pir, 706-phenolic-foam, 708-pha, 710-pcl, 712-transparent-pa, 714-pvdf-uf, 716-pp-gf30, 718-pp-woven, 720-pe-greenhouse, 722-tpu-film, 724-pva-film, 726-stretch-wrap, 728-bubble-wrap, 730-pbt-gf30, 732-pe-rt, 734-silicone-core-pipe, 736-epoxy-laminate, 738-pf-molding, 740-melamine-ware, 742-abspvc, 744-ca
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Plastics body text expanded (batch 3, 36 cards)
- 36 Plastics cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: structure, properties, processing and material selection
- Cards covered: 604-bmi, 606-cyanate-ester, 608-pvdf, 610-pfa, 612-fep, 614-lldpe, 615-rotomolded-pe, 616-evoh, 618-pa1010, 620-pes, 622-peba, 624-poe, 626-pp-r, 628-pe-x, 630-pvac, 632-pva, 634-pla, 636-pbat, 638-pbs, 640-mc-nylon, 642-etfe, 644-vinyl-ester, 646-alkyd-resin, 648-ion-exchange-resin, 650-pp-b, 652-pe100, 654-mpe, 656-tpo, 658-pp-nonwoven, 660-pb-1, 662-hdpe-corrugated, 664-xlpe-cable, 666-pvc-cable, 668-pvc-paste, 670-pvc-foam-board, 672-epe
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Plastics body text expanded (batch 2, 36 cards)
- 36 Plastics cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: structure, properties, processing and material selection
- Cards covered: 532-asa, 534-peek, 536-pei, 538-pi, 540-lcp, 542-pps, 544-ptfe, 546-ep, 548-pf, 550-up, 552-pur, 554-tpu, 556-tpe, 558-tpv, 560-eps, 562-epp, 564-pa11, 566-pa46, 568-ppa, 570-pc-abs, 572-pa6-gf30, 574-petg, 576-eva, 578-pvb, 580-cpvc, 582-hips, 584-san, 586-coc-cop, 588-cpe, 590-ppsu, 592-psu, 594-pekk, 596-uf, 598-mf, 600-furan-resin, 602-silicone-resin
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Metals body text expanded (batch 8, 20 cards)
- 20 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment, material selection and substitution
- Cards covered: 460-ah36, 462-dt4, 464-nab, 466-al-li, 468-tzm, 470-constantan, 472-thermocouple-alloy, 474-35vb, 476-hrb500, 478-piano-wire, 480-boron-steel, 482-pm-iron, 483-mim, 484-pt-rh, 485-metal-rubber, 486-cermet, 488-ccs-wire, 490-3cr2w8v, 492-wha, 494-tantalum
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Plastics body text expanded (batch 1, 16 cards)
- 16 Plastics cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: structure, properties, processing and material selection
- Cards covered: 500-hdpe, 502-ldpe, 504-uhmwpe, 506-pp, 508-pvc, 510-ps, 512-abs, 514-pc, 516-pa6, 518-pa66, 520-pa12, 522-pom, 524-pbt, 526-pet, 528-pmma, 530-ppo
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Metals body text expanded (batch 7, 36 cards)
- 36 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment, material selection and substitution
- Cards covered: 378-single-crystal-superalloy, 380-nicr8020, 382-fesial-core, 384-bonded-ndfeb, 386-thermostat-bimetal, 388-al-5754, 392-55sicr, 394-qt500-7, 398-18cr2ni4wa, 400-ht300, 402-ni-resist, 404-hal77-2, 406-zcuzn38mn2p1, 408-al-2014, 412-al-2219, 414-inconel-600, 416-gh2132, 418-stellite, 420-yg6, 422-yw1, 424-gt35, 426-g20crni2mo, 428-galvanized-steel, 430-we43, 434-smo254, 436-17-7ph, 440-25cr2mova, 442-12crni3, 444-f45mnvs, 446-al-6101, 450-zl109, 452-if-steel, 454-aluminized-steel, 456-tinplate, 457-tfs, 458-trip-steel
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Metals body text expanded (batch 6, 30 cards)
- 30 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment, material selection and substitution
- Cards covered: 318-al-3004, 320-alsi10mg, 322-al-8011, 324-hpb59-1, 326-bzn15-20, 328-qsi3-1, 330-zcusn10p1, 332-tp2, 334-tu1, 336-cu-foil, 338-cca-wire, 340-c194, 342-az31, 344-zamak5, 346-n6, 348-pb-sb-alloy, 350-babbitt, 352-qt600-3, 354-kth350-10, 356-u71mn, 358-dc01, 360-sphc, 362-steel-08, 364-q420, 366-q690, 368-30crmnsia, 370-crb550, 372-coldheading, 374-di-pipe, 376-adi
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Metals body text expanded (batch 5, 24 cards)
- 24 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment, material selection and substitution
- Cards covered: 272-300m, 274-18ni, 276-439, 278-60si2crva, 280-20cr, 282-p20, 284-m42, 286-yt15, 288-410, 290-h68, 292-b30, 294-nm400, 295-hardfacing-plate, 296-monel-400, 298-hastelloy-c276, 300-q245r, 302-35crmo, 304-40crnimoa, 306-15crmo, 308-12cr1mov, 310-201, 312-304l, 314-3cr13, 316-a380
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Metals body text expanded (batch 4, 24 cards)
- 24 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment, material selection and substitution
- Cards covered: 226-tc11, 228-ta15, 230-gh4169, 232-4j36, 233-3j53, 234-4j29, 236-yg8, 238-silicon-steel, 240-permalloy, 242-alnico, 244-smco, 246-ndfeb, 248-dp590, 250-22mnb5, 252-mn13, 254-09cupcrni, 256-09mnnidr, 258-q345r, 260-x70, 262-crwmn, 264-5crnimo, 266-dc53, 268-s136, 270-301
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-02
### [Materials Atlas] Metals body text expanded (batch 3, 18 cards)
- 18 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment, material selection and substitution
- Cards covered: 194-t10, 196-m2-hss, 197-pm-hss, 198-9sicr, 200-q390, 202-q460, 204-38crmoal, 206-440c, 208-904l, 210-2507, 212-321, 214-15-5ph, 216-qal9-4, 218-hsn62-1, 220-b10, 222-crzr-copper, 224-tungsten-copper, 225-tungsten-electrode
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-01
### [Materials Atlas] Metals body text expanded (batch 1, 31 cards)
- 31 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment (including condition designations), material selection and substitution routes
- Cards covered: 112-42crmo, 114-65mn, 116-gcr15, 118-cr12mov, 120-h13, 122-y15, 124-304, 126-316l, 128-430, 130-420, 132-17-4ph, 134-2205, 136-310s, 138-ht250, 140-qt450-10, 142-rut450, 144-zg270-500, 146-high-chrome-iron, 148-al-1050, 150-al-3003, 152-al-5052, 154-al-5083, 156-al-6061, 158-al-6063, 170-zl104, 172-t2-copper, 174-h62, 176-h59, 178-qsn6-5-0-1, 180-qbe2, 448-zg310-570
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-01
### [Materials Atlas] Metals body text expanded (batch 2, 18 cards)
- 18 Metals cards: body text expanded to 1,500–2,000 Chinese characters per card (previously about 950 characters per card); topics: composition and microstructure, key properties, processing and heat treatment, material selection and substitution
- Cards covered: 100-q235, 102-q345, 104-steel-45, 106-steel-20, 108-40cr, 110-20crmnti, 160-al-6082, 162-al-2024, 164-al-7075, 166-adc12, 168-a356, 169-zl102, 182-ta2, 184-tc4, 186-az91d, 188-zamak3, 190-60si2mn, 192-50crva
- Only body bullet points, usage scenarios and common confusions were expanded; the diagram SVG, one-line summary, demo annotations, composition and structure, quiz, what to learn next, sources and engineering-drawing technical requirements block are unchanged

## 2026-12-01
### [NEV Knowledge Atlas] Division of responsibilities between domain control and zonal architecture clarified
- The domain controller card focuses on domain partitioning criteria and the benefits and costs of centralization; controller hosting, isolation and thermal management are no longer covered in detail
- The zonal architecture card focuses on the shift of the partitioning axis, the basis for harness benefit figures and the cost of redundancy; power distribution down-shift, I/O access and application up-shift are no longer covered in detail
Includes: domain-controller, zonal-architecture

## 2026-11-30
### [Craft Knowledge Atlas] Additive manufacturing completed and craft atlas overview body text expanded (batch 2, 6 cards)
- DED, continuous-fiber reinforced printing, multi-material printing, WAAM arc additive manufacturing and laser cladding (5 cards) complete the additive manufacturing topic; the craft atlas overview completes the final closure; all 6 Chinese body texts expanded to motor-atlas depth (about 2,900–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: powder feeding/wire feeding and the reverse repair chain in DED; critical length and path design in continuous-fiber printing; interfaces and digital materials in multi-material printing; heat input and near-net-shape accounting in WAAM; dilution rate and cladding material selection in laser cladding; material-state-based family grouping and a full-chain example in the overview
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs and positions on the main line are unchanged; values are uniformly labelled as illustrative / typical order of magnitude / industry convention

## 2026-11-30
### [Craft Knowledge Atlas] Liquid forming completed and additive manufacturing body text expanded (batch 1, 7 cards)
- Plaster mold casting completes the liquid forming topic; FDM, SLA/DLP, SLS, SLM, EBM and binder jetting (6 cards) open the additive manufacturing topic; all 7 Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: water-to-plaster ratio and drying schedule for plaster slurry; material families and parameter tuning in FDM; light-source architecture and resin systems in SLA; powder-bed temperature and shrinkage calibration in SLS; scanning strategy and supports in SLM; vacuum and preheating in EBM; binder dosage and sintering schedule in binder jetting
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs and positions on the main line are unchanged; values uniformly labelled as illustrative / typical order of magnitude / industry convention; card 608 corrects the direction of the buy-to-fly ratio wording in the original card, in both Chinese and English

## 2026-11-30
### [Craft Knowledge Atlas] Liquid forming body text expanded (batch 3, 7 cards)
- Shell mold casting, squeeze casting, semi-solid forming, differential-pressure casting, V-process molding, core making and vacuum riser casting (7 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: coated sand and the shell-building window in shell mold casting; pressure-time sequence and heat treatability in squeeze casting; globular grains and thixotropic/rheocast routes in semi-solid forming; vessel pressure balance and differential-pressure drive in differential-pressure casting; the film–dry sand–negative pressure combination in V-process molding; core sand systems and core-setting/venting in core making; lift height and pressure-difference calculation in vacuum riser casting
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs and positions on the main line are unchanged; values uniformly labelled as illustrative / typical order of magnitude / industry convention

## 2026-11-30
### [Craft Knowledge Atlas] Liquid forming body text expanded (batch 2, 8 cards)
- Resin-bonded sand, permanent mold, high-pressure die casting, low-pressure casting, investment casting, lost-foam casting, centrifugal casting and continuous casting (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: acid-catalyzed crosslinking and bench life of resin-bonded sand; thermal balance and coatings in permanent molds; three-stage shot velocity and air entrapment in high-pressure die casting; riser tube and pressure curve in low-pressure casting; error chain and shell layer count in investment casting; pattern foam and coating permeability in lost-foam casting; rotational speed–linear speed and bimetallic cladding in centrifugal casting; superheat and secondary cooling/casting speed linkage in continuous casting
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs and positions on the main line are unchanged; values uniformly labelled as illustrative / typical order of magnitude / industry convention

## 2026-11-30
### [Craft Knowledge Atlas] Plastics and composites forming completed and liquid forming body text expanded (batch 1, 8 cards)
- Vacuum infusion, laser transmission welding, in-mold decoration, vacuum bag forming, insert injection molding, stretch blow molding and film casting (7 cards) complete the plastics topic; sand mold casting opens the liquid forming topic; all 8 Chinese body texts expanded to motor-atlas depth (about 2,900–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: flow medium layout and Darcy's law in vacuum infusion; light-transmitting/light-absorbing pairing and line energy in laser transmission welding; film preforming and the labeling/transfer split in IMD; three-step pressure staging in vacuum bag forming; insert grip and preheating; biaxial orientation and draw ratio in stretch blow molding; die lip cross-direction uniformity and quenching optics in film casting; molding sand system and riser/gating feeding in sand mold casting
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs and positions on the main line are unchanged; values uniformly labelled as illustrative / typical order of magnitude / industry convention

## 2026-11-30
### [Craft Knowledge Atlas] Plastics and composites forming body text expanded (batch 2, 8 cards)
- Foam molding, hand lay-up, filament winding, pultrusion, autoclave molding, RTM, SMC compression molding and hot-plate welding (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: nucleation–growth–fixation three stages and open/closed cell mechanisms in foaming; resin content and bubble control in hand lay-up; winding-angle mechanics and tension schedule in filament winding; cure point and die zones in pultrusion; autoclave curing cycle and porosity as key control; preforming and wet-out window in RTM; maturation and flow orientation in SMC; melt layer depth and switching window in hot-plate welding
- Card 518 corrected: the original card classified thermal decomposition of the blowing agent under physical foaming; physical foaming is vaporization of low-boiling-point liquids or precipitation of compressed gas, while chemical decomposition is listed separately
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs and positions on the main line are unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Plastics and composites forming body text expanded (batch 1, 8 cards)
- Two-shot injection molding, gas-assisted injection molding, extrusion, blow molding, calendering, rotational molding, compression and transfer molding, thermoforming (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: two-shot indexing and interfacial interdiffusion; gas channels and short-shot amount in gas-assisted injection; screw three zones and die operating point in extrusion; parison melt strength and wall thickness distribution in blow molding; roll gap and speed ratio in calendering; sintering line and cooling line in rotational molding; curing window for thermosets in compression molding; draw ratio and plug assist in thermoforming
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Heat treatment completed and plastics forming body text expanded (batch 1, 8 cards)
- Austempering, laser hardening, hot isostatic pressing, spheroidizing annealing, straightening, interrupted quenching and natural aging (7 cards) complete the heat treatment and modification topic; injection molding (1 card) opens the plastics and composites forming topic; all 8 Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: austempering and ADI; absorptivity and layer depth in laser hardening; canning and the three pressing steps in hot isostatic pressing; spheroidization curve types and hardness acceptance; over-correction and residual stress in straightening; holding above Ms in interrupted quenching; kinetics and rivet cold storage in natural aging; plasticizing–filling–packing–cooling chain in injection molding
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Heat treatment body text expanded (batch 2, 8 cards)
- Nitriding, induction hardening, solution treatment, age hardening, cryogenic treatment, stress-relief annealing, vacuum heat treatment and work hardening (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: nitrided layer and white layer control; skin effect and frequency selection in induction heating; solution window and stainless steel sensitization; precipitation sequence and aging peak curve; retained austenite and dimensional stability in cryogenic treatment; boundary between stress relief and recrystallization; partial pressure and gas quenching in vacuum furnaces; dislocation multiplication and work-hardening curve
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Joining processes completed and heat treatment body text expanded (batch 1, 8 cards)
- Laser-arc hybrid welding, gas welding, and the first 6 cards of the heat treatment and modification topic (annealing, normalizing, quenching, tempering, quench-and-tempering, carburizing): 8 cards in total, Chinese body texts expanded to motor-atlas depth (about 2,900–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: laser/arc division of labor and source spacing in hybrid welding; flame types and flashback safety in gas welding; temperature ranges of the annealing family; air cooling and uniform refinement in normalizing; hardenability and cooling paths; four tempering stages and temper embrittlement; steel selection for quenched-and-tempered steels; carbon potential and case depth in carburizing
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Joining processes body text expanded (batch 3, 8 cards)
- Snap-fit, submerged arc welding, flux-cored wire welding, plasma arc welding, projection welding, stud welding, wear-resistant hardfacing and friction welding (8 cards): Chinese body texts expanded to motor-atlas depth (about 2,900–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: cantilever beam and pull-out angle in snap-fit; flux slagging and multi-wire in submerged arc welding; slag system metallurgy and self-shielding in flux-cored wire welding; three modes of plasma arc welding; joint and coating in projection welding; arc strike and upsetting in stud welding; dilution rate and interpass temperature in hardfacing; two energy routes and three-zone microstructure in friction welding
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Joining processes body text expanded (batch 2, 8 cards)
- Ultrasonic welding, electron beam welding, brazing, diffusion welding, adhesive bonding, riveting, threaded fastening and interference fit (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: boundary between solid-state and fusion joining; vacuum prerequisite of electron beam welding; filler metal and flux selection in brazing; three stages and interlayer in diffusion welding; five-layer joint and peel as key in adhesive bonding; rivet and blind rivet categories; preload and tightening process; interference amount and stress fit
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Post-processing completed and joining process body text expanded (batch 1, 8 cards)
- Vibratory finishing (1 card) completes the post-processing and inspection topic; the first 7 joining cards (shielded metal arc welding, gas tungsten arc welding/TIG, gas metal arc welding/MIG-MAG, laser welding, resistance spot welding, seam welding, friction stir welding): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: weld pool and shielding in fusion welding; three energy paths of arc/laser/solid-state; welding parameter window and heat input; metallurgical zones and defect criteria of joints; spot weld nugget and shunting; solid-state joining mechanism of friction stir welding
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Post-processing and inspection body text expanded (batch 3, 8 cards)
- Leak detection, roller burnishing, hardness testing, residual stress measurement, surface roughness measurement, optical emission spectrometry, mechanical testing and pickling (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: three leakage paths and test window; burnishing parameters and compressive stress layer; scale selection and hardened layer gradient; X-ray diffraction and blind-hole method; amplitude/distribution/spatial parameters; sample preparation and grade determination window; specimens and data distortion; acid solution systems and hydrogen embrittlement
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Post-processing and inspection body text expanded (batch 2, 8 cards)
- Radiographic testing, magnetic particle testing, penetrant testing, eddy current testing, metallographic analysis, coordinate measuring, industrial CT and cleanliness testing (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,200–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: radiation sources and image quality indicators; magnetization methods and field strength; penetrant systems and process chain; frequency and penetration depth; sample preparation and rating; failure criteria of measurement systems; sources of resolution and scanning parameters; weighing and counting routes
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Solid-state forming body text expanded (batch 3, 4 cards, topic completed)
- Hydroforming, hot upsetting, thread rolling and metal injection molding (4 cards): Chinese body texts expanded to motor-atlas depth (about 3,200–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: internal pressure and feed triangle; electric upsetting and initial forging window; billet diameter and die life; feedstock and debinding-sintering window
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Post-processing and inspection body text expanded (batch 1, 4 cards)
- Deburring, shot peening, non-destructive testing overview and ultrasonic testing (4 cards): Chinese body texts expanded to motor-atlas depth (about 3,200–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: burr sources and edge condition marking; Almen strips and coverage; physical quantities of the five methods and selection basis; probe sound field and signal interpretation
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged (in the sources for 804, the year of GB/T 11345 is updated to the current edition 2023)

## 2026-11-30
### [Craft Knowledge Atlas] Solid-state forming body text expanded (batch 1, 8 cards)
- Free forging, die forging, cold heading, cold extrusion, hot extrusion, blanking, deep drawing and bending (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,100–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: temperature window and deformation amount; forging ratio and die cavity design; triaxial compressive stress and passes; nesting and material utilization; developed length and springback compensation; die life and inspection
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Craft Knowledge Atlas] Solid-state forming body text expanded (batch 2, 8 cards)
- Flanging, spinning, rolling, drawing, fine blanking, roll forging, powder metallurgy and cross-wedge rolling (8 cards): Chinese body texts expanded to motor-atlas depth (about 3,000–3,250 Chinese characters per card), English cards rewritten in sync
- New coverage: flanging coefficient and hole edge; sine law and spinning passes; bite conditions and strip shape; per-pass reduction and die matching; four zones of the sheared edge and toothed ring holder; roll gap and groove; density and porosity; wedge geometry and spread
- Existing values, standard numbers, cross-links and sources are retained; additions only, no deletions; diagram SVGs unchanged

## 2026-11-30
### [Auto Electronics Atlas] EMC and reliability (reliability side) supplementary body text expanded (batch 3, 4 cards)
- Reliability testing, FMEA and FTA, derating design and mission profile (4 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync (all 18 cards of the EMC and reliability topic completed)
- New coverage: test spectrum and acceleration models; fault tree and risk ranking; derating criteria and temperature derating curve; mission profile and damage accumulation
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / industry convention

## 2026-11-30
### [Auto Electronics Atlas] Electronics manufacturing and testing body text expanded (batch 2, 5 cards, topic completed)
- ESD control in manufacturing, traceability and manufacturing execution, incoming material quality, yield and rework, new product introduction and ramp-up (5 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync (electronics manufacturing and testing topic completed)
- New coverage: three lines of defense and shop-floor management; traceability data model and depth classification; incoming material retesting and moisture sensitivity management; rework reliability cost and repair/scrap downgrade economics; NPI four stages and closing gate
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / industry convention / per product specification; alias wording avoids characters missing from the pinyin mapping ("burn-in" changed to "powered aging", "production history" changed to "production record")

## 2026-11-30
### [Auto Electronics Atlas] EMC and reliability completed and electronics manufacturing and testing body text expanded (batch 1, 18 cards)
- Anti-corrosion design, vibration fatigue, field failure analysis and quality closed loop (4 cards, completing the EMC and reliability topic), plus PCBA process, PCB manufacturing, SMT placement, reflow soldering, wave/selective soldering, SPI/AOI, ICT, EOL functional testing, HIL, EMC test implementation, aging and stress screening, conformal coating, crimping and through-hole, X-ray inspection (14 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: three elements of corrosion and protective layers; random vibration and fatigue life; failure analysis tool spectrum and report chain; quality closed loop and traceability; PCB stack-up and process capability; solder paste and stencil window; thermal profile and defects; through-hole filling and shadowing; optical inspection and false calls; test coverage and fixtures; vehicle-level EMC testing; screening intensity and overstress cost; coating systems and rework; crimp window and failure criteria; X-ray imaging chain and interpretation
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / industry convention / per product specification; the alias of 702, "electromagnetic disturbance emission", is changed to "electromagnetic noise emission" per the pinyin mapping (Chinese and English in sync)

## 2026-11-30
### [Auto Electronics Atlas] Electrical/electronic architecture completed and first EMC and reliability batch body text expanded (12 cards)
- Software-defined vehicle architecture and signal integrity (2 cards, completing the electrical/electronic architecture topic), plus EMC overview, electromagnetic emission, electromagnetic immunity, common mode and differential mode, filter design, shielding design, PCB layout EMC, automotive transient interference, ESD immunity and reliability overview (10 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: hardware-software decoupling and upgrade package form; transmission lines and eye diagram budget; emission and immunity as two sides; common-mode/differential-mode discrimination and measurement; filter parasitics and high-frequency failure; shielding effectiveness and apertures/seams; stack-up and reference planes; load dump and transient energy budget; discharge network and bonding path; life distribution and acceleration conversion
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / industry convention; card 718 corrects the original card's FIT explanation typo (per billion device-hours)

## 2026-11-30
### [Auto Electronics Atlas] Electrical/electronic architecture body text expanded (batch 3, 8 cards)
- Power budget, network topology design, gateway and routing, signal matrix and DBC, SOA service-oriented architecture, electronic component placement, fail-operational design and redundancy architecture (8 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync (electrical/electronic architecture topic completed)
- New coverage: three ledgers of power/sleep/voltage drop; topology shapes and network segment division; forwarding granularity and protocol conversion; six signal elements and generation chain; service granularity and discovery/deployment; micro-environment and electromagnetic constraints; four-level failure spectrum; independence and voting
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / industry convention

## 2026-11-30
### [Auto Electronics Atlas] Domain control supplement and electrical/electronic architecture body text expanded (batch 2, 8 cards)
- Automotive software continuous integration, connectors, grounding and return current design, domain-centralized architecture, architecture evolution, zonal control architecture, power distribution and wiring harness design (8 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: pipeline staging and reproducibility; crimping and contact interface; four types of return path layering; two levels within a domain and inter-domain gateway; three-generation evolution and migration window; zone partitioning and distribution down-shift; fuse characteristic matching; cross-section selection and routing
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / industry convention

## 2026-11-30
### [Auto Electronics Atlas] Domain control and software completed and first electrical/electronic architecture batch body text expanded (batch 5, 8 cards)
- Embedded coding standards, domain controllers, cross toolchains, Bootloader, software V-model, automotive real-time operating systems, vehicle operating systems and electrical/electronic architecture overview (8 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync (domain control and software topic completed)
- New coverage: rule classification and evidence chain; in-domain integration and failure domains; reproducible builds; boot sequence and secure boot; traceability matrix; scheduling and priority inversion; task family and selection; architecture main line and review; zoning and harness weight reduction
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / industry convention / per project documents

## 2026-11-30
### [Auto Electronics Atlas] Domain control and software body text expanded (batch 4, 8 cards)
- Zonal controllers, automotive real-time operating systems, SOME/IP, OTA updates, AUTOSAR adaptive platform, safety mechanisms, functional safety and ASIL, automotive cybersecurity (8 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: zoning and distribution down-shift; scheduling and priority inversion; service discovery and serialization; update orchestration and rollback; functional clusters and methodology; degradation paths and time budget; classification and hardware metrics; threat analysis and defense in depth
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / per the manual

## 2026-11-30
### [Auto Electronics Atlas] In-vehicle networking completed and domain control and software body text expanded (batch 3, 8 cards)
- Bus-off handling, SecOC communication security, LVDS/SerDes, XCP calibration, ECU overview, AUTOSAR classic platform, Hypervisor, DDS middleware (8 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: error state machine and graded recovery; authentication and freshness overhead; coding and link equalization; DAQ/calibration and A2L; five-segment structure and selection; four-layer BSW abstraction; virtualization resource partitioning; entity model and QoS
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / per the manual

## 2026-11-30
### [Auto Electronics Atlas] Sensor supplement and in-vehicle networking and communication body text expanded (batch 2, 10 cards)
- Solenoid valve actuators, piezoelectric actuators (English added), telematics unit, ultra-wideband, Bluetooth and in-vehicle Wi-Fi, UDS diagnostics, TSN, DoIP, network management and in-vehicle antenna system (10 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: low power consumption and holding force; actuator response bandwidth; cellular and satellite links; ranging and safety; service and addressing division of labor; time synchronization and scheduling; diagnostic transport layer and routing; state machine and selective wake-up; frequency band and placement trade-offs
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / per the manual

## 2026-11-30
### [Auto Electronics Atlas] In-vehicle networking and communication body text expanded (batch 1, 8 cards)
- In-vehicle network overview, CAN bus, CAN FD, CAN XL, LIN bus, FlexRay, automotive Ethernet and automotive Ethernet physical layer (8 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: three bus types and network segment division; frame structure and network design; bandwidth and real-time algorithm; loop delay and TDC; schedule table and time determinism; static and dynamic segments; topology and TSN trio; PMA/PCS and link training
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / calculated value / per the manual

## 2026-11-30
### [Auto Electronics Atlas] Sensors and actuators body text expanded (batch 3, 8 cards)
- Camera modules, LiDAR, gas sensors, actuator overview, SENT interface, signal conditioning, smart actuators and DC motor actuators (8 cards): Chinese body texts expanded to about 2,900–3,250 Chinese characters per card, English cards rewritten in sync
- New coverage: vehicle installation and calibration; route from photons to point clouds; selection and integration; actuation chain and driver classification; frame structure and timing; conditioning chain and fault zones; diagnostics and fail-safe; transmission chain and selection matching
- Existing values, standard numbers, cross-links and sources are retained, supplements only; diagram SVGs and positions on the main line are unchanged; new values uniformly labelled as illustrative / typical order of magnitude / industry convention / per the manual

## 2026-11-30
### [Auto Electronics Atlas] Sensors and actuators bodies deepened (second batch, 8 cards)
- Resolvers, Hall current sensors, temperature sensors, pressure sensors, MEMS sensors, inertial sensors, ultrasonic sensors and millimetre-wave radar — 8 cards — have their Chinese body text deepened to about 2,900–3,250 Chinese characters per card, with the English cards rewritten in step
- New coverage: the decoding chain and interfaces; Hall versus magnetoresistive routes; thermistor and thermocouple families; piezoresistive versus capacitive comparison; bulk versus surface micromachining; bias-stability grades; acoustic structure and blind zones; beat frequency, Doppler and 4D imaging radar
- Existing values, standard numbers, cross-links and sources are retained and only supplemented; figure SVGs and their positions on the main line are unchanged; new values are uniformly labelled as illustrative, typical order of magnitude, industry convention or per the manual

## 2026-11-30
### [Auto Electronics Atlas] Power electronics and e-drive concluded; first sensors and actuators batch (batch 6, 8 cards)
- Precharge circuits, power-stage fault protection, power-stage thermal design, battery monitoring chips, e-drive integration, high-voltage safe discharge, the automotive sensor overview and magnetic encoders — 8 cards — have their Chinese body text deepened to about 2,900–3,250 Chinese characters per card, with the English cards rewritten in step
- New coverage: safety responsibilities in the power-up sequence; protection set-points and recovery after a trip; loss and thermal-resistance chains; the sampling chain and balancing path; integration levels and shared housing and cooling; residual energy and active versus passive discharge; the six transducer families and the selection chain; the magnetoresistive and Hall routes and their calibration
- Existing values, standard numbers, cross-links and sources are retained and only supplemented; figure SVGs and their positions on the main line are unchanged; new values are uniformly labelled as illustrative, typical order of magnitude, industry convention or per the manual

## 2026-11-30
### [Auto Electronics Atlas] Power electronics and e-drive bodies deepened (batch 5, 8 cards)
- Field-oriented control, PWM modulation, DC-DC converters, power-factor correction, LLC resonant converters, on-board chargers, power-module packaging and current sensing — 8 cards — have their Chinese body text deepened to about 2,900–3,250 Chinese characters per card, with the English cards rewritten in step
- Existing values, standard numbers, cross-links and sources are retained and only supplemented; figure SVGs and their positions on the main line are unchanged; new values are uniformly labelled as illustrative, typical order of magnitude, industry convention or per the manual

## 2026-11-30
### [Auto Electronics Atlas] Power electronics and e-drive bodies deepened (first batch, 8 cards)
- The power electronics overview, gallium nitride devices, IGBTs, power diodes, gate drivers, silicon carbide MOSFETs, isolated power supplies and isolated communication, and traction inverters — 8 cards — have their Chinese body text deepened to about 2,900–3,250 Chinese characters per card, with the English cards rewritten in step
- Existing values, standard numbers, cross-links and sources are retained and only supplemented; figure SVGs and their positions on the main line are unchanged; new values are uniformly labelled as illustrative, typical order of magnitude, industry convention or per the manual

## 2026-11-30
### [Auto Electronics Atlas] Automotive-grade chips and semiconductors bodies deepened (third batch, 8 cards)
- Semiconductor materials, AEC-Q100 reliability qualification, chip failure mechanisms, on-chip ESD protection, low-power design, chip-level safety mechanisms, the automotive chip supply chain and the chip design flow — 8 cards — have their Chinese body text deepened to about 2,900–3,250 Chinese characters per card, with the English cards rewritten in step
- New coverage: the material family tree and process windows; the qualification family and its five test groups; acceleration models and mechanism-by-mechanism analysis; the clamp window and layout coordination; sleep modes and the dark-current budget; lockstep and memory protection; capacity reservation and source-switching cost; the automotive-specific additions in the design flow
- Existing values, standard numbers, cross-links and sources are retained and only supplemented; figure SVGs and their positions on the main line are unchanged; new values are uniformly labelled as illustrative, typical order of magnitude, industry convention or per the manual

## 2026-11-30
### [Auto Electronics Atlas] Automotive-grade chips and semiconductors bodies deepened (second batch, 7 cards)
- Automotive-grade analog ICs, PMICs, automotive memory and EEPROM/NVRAM, IC packaging and advanced packaging, and process nodes — 7 cards — are deepened to motor-atlas depth, about 2,900–3,250 Chinese characters per card, with the English cards rewritten in step
- New coverage: the analog parts in a signal chain; power management and functional safety; memory endurance and failure; thermal and mechanical constraints of packaging; interconnect density in advanced packaging; process nodes and automotive lifetime; the qualification family and its five test groups
- Existing values, standard numbers, cross-links and sources are retained and only supplemented; figure SVGs and their positions on the main line are unchanged; new values are uniformly labelled as illustrative, typical order of magnitude, industry convention or per the manual

## 2026-11-30
### [Auto Electronics Atlas] Atlas overview and automotive-grade chips deepened (first batch, 8 cards)
- The Automotive Electronics Knowledge Atlas overview, together with automotive-grade semiconductors, automotive-grade MCUs, automotive-grade SoCs, AI accelerators, DSPs, FPGAs and custom ASICs — 8 cards — are deepened to motor-atlas depth, about 2,900–3,250 Chinese characters per card, with the English cards rewritten in step
- New coverage: AEC-Q100 grades and the three selection questions; the chain from wafer to vehicle; real-time performance and peripheral integration; the compute metric and memory bandwidth; the feed bottleneck and deployment chain; FPGA hard cores and SEU; ASIC NRE and the volume threshold; the overview's two flows and the dependency direction of the eight topics
- Existing values, standard numbers, cross-links and sources are retained and only supplemented; figure SVGs and their positions on the main line are unchanged; new values are uniformly labelled as illustrative, typical order of magnitude, industry convention or per the manual

## 2026-11-29
### v1.9.0 Every atlas gains its own overview page
- Selecting an atlas on the collection home page opens that atlas's overview page, which contains the atlas identity, a lead paragraph and diagram, four reading sections, all topic entries and three starting suggestions
- The home page and overview page no longer count the overview as a topic: the total across the five atlases changes from 46 to 41, while the total of 1,559 cards is unchanged

## 2026-11-29
### Each atlas gains its own overview page
- Selecting any atlas from the home page opens its overview, which contains the atlas identity, a lead paragraph and diagram, four reading sections, topic entries and starting suggestions
- The overview is now a standalone page rather than a card; existing overview links remain valid and keep their original addresses

## 2026-11-29
### [Craft Knowledge Atlas] Figure label sizes fixed across the atlas (first batch, figure check cleared)
- Label sizes in the figures of all 166 Chinese cards are raised uniformly to at least 12px (13px for main labels), overlapping labels are re-laid out, and text is constrained within the 400x225 canvas
- All 166 English cards are fixed in step; the long English caption in the overview diagram is split over two lines to eliminate overflow
- Figure re-check: 0 failures in Chinese and 0 in English (the 17 layout warnings are advisory items for more than 6 labels or no leader line, and no information in the figures has been removed)

## 2026-11-29
### [Craft Knowledge Atlas] Material removal bodies deepened (first batch, 5 cards)
- The Chinese body text of turning, milling, drilling, boring and reaming — 5 cards — is deepened to motor-atlas-level depth (about 2,900–3,250 Chinese characters per card), with the English cards rewritten in step
- New coverage: tool materials and wear; cutting parameters and cooling; clamping and accuracy inspection; process routing and boundary statements
- Existing values, standard numbers, cross-links and sources are retained with additions only; figure SVGs are unchanged

## 2026-11-29
### [Craft Knowledge Atlas] Material removal bodies deepened (second batch, 6 cards)
- The Chinese body text of grinding, honing, gear hobbing, gear shaping, broaching, and planing and slotting — 6 cards — is deepened to motor-atlas-level depth (about 3,000–3,250 Chinese characters per card), with the English cards rewritten in step
- New coverage: tooth rise per pass and chip splitting; the five grinding-wheel factors and grinding heat; honing cross-hatch and plateau parameters; differential linkage and tool wear; the accuracy error chain and inspection
- Existing values, standard numbers, cross-links and sources are retained with additions only; figure SVGs are unchanged

## 2026-11-29
### [Craft Knowledge Atlas] Material removal bodies deepened (third batch, 8 cards)
- The Chinese body text of tapping and threading, EDM die sinking, wire EDM, laser cutting, waterjet cutting, plasma cutting, ultrasonic machining and gear shaving — 8 cards — is deepened to motor-atlas-level depth (about 3,100–3,250 Chinese characters per card), with the English cards rewritten in step
- New coverage: pulse parameters and discharge gap; cutting parameters and kerf-quality grading; multiple passes and stress; electrode and tool wear; accuracy calculation and inspection
- Existing values, standard numbers, cross-links and sources are retained with additions only; figure SVGs are unchanged

## 2026-11-29
### [Craft Knowledge Atlas] Material removal bodies deepened (fourth batch, 7 cards, topic complete)
- The Chinese body text of gear grinding, gun drilling, gear honing, lapping, polishing, abrasive flow machining and sawing — 7 cards — is deepened to motor-atlas-level depth (about 3,000–3,250 Chinese characters per card), with the English cards rewritten in step
- All 26 cards in the Material Removal topic have completed deepening (300–350)
- New coverage: generating versus form grinding trade-offs; high-pressure cooling and chip evacuation; abrasives and dressing; abrasive media management; cut-surface quality and downstream operations
- Existing values, standard numbers, cross-links and sources are retained with additions only; figure SVGs are unchanged

## 2026-11-29
### [Auto Electronics Atlas] Figure label sizes fixed across the atlas (first batch)
- Figure SVG label sizes across 320 Chinese and English cards are enlarged uniformly to at least 12px (13px for main titles), and label bounding-box overlaps are eliminated
- Ten difficult figures are manually re-laid out and line-broken (336 smart actuator, 324 gas sensor, 514 SOME/IP, 530 RTE, 804 SMT, 814 EOL, 818 EMC, 828 ESD, 602 architecture evolution), with long labels split over two lines and boxes and annotation bars re-laid out
- This batch adjusts figure layout only; body text, sources and quiz questions are unchanged

## 2026-11-29
### [Materials Atlas] Figure label sizes fixed across the atlas (first batch, Materials)
- Figure SVG label sizes across 924 cards are enlarged uniformly to at least 12px (13px for main titles), and label bounding-box overlaps are eliminated
- Two problematic figures are re-laid out in full: 1708-pcm (phase-change enthalpy–temperature curve redrawn) and 1816-cdte-thin-film (layered cross-section redrawn, with long labels split over two lines)
- Hard-coded colours in 1810-quantum-dot are changed to the template's brand colour variables
- Long figure captions on 22 cards are split or moved so that text no longer runs outside the canvas
- This batch adjusts figure layout only; body text, sources and quiz questions are all unchanged

## 2026-11-29
### [NEV Knowledge Atlas] Three term cards gain body-text visualization samples
- The e-drive system card adds a three-dimensional comparison of industrial and automotive motors and condenses the "Assessment and constraints of automotive e-drive" section
- The regenerative braking card adds a three-gate diagram for recovery output and condenses the "Physics of recovery" section
- The voltage platform card adds a gains-versus-costs ledger figure and condenses the "Three gains, three costs" section
Includes: edrive-system, regen-braking, voltage-platform

## 2026-11-29
### [NEV Knowledge Atlas] Division of labour between CAN and Ethernet clarified
- The CAN card now explains the division of labour at the vehicle level: the message ID serves as priority, powertrain and body use separate subnets, and each of the three protocol generations covers one layer; electrical details of arbitration are no longer expanded
- The automotive Ethernet card focuses on three job roles and network-selection criteria; physical-layer specifications and time-sensitive networking sub-standards are no longer expanded
Includes: can-bus, automotive-ethernet

## 2026-11-28
### [Auto Electronics Atlas] Traction inverter and zonal architecture scopes narrowed
- Traction inverter: explicitly limited to the power conversion stage; removed the "engine control unit" analogy, the pedal command chain, efficiency values and the 800V platform benefit narrative
- Zonal architecture: removed the unsourced claim about generational harness weight reduction, and added a note that weight-reduction ratios and generational architecture benefits are not covered

## 2026-11-27
### [Electric Machines Atlas] Figure view labels and cross-links completed
- View-type labels and captions are added to 25 figures, specifying the viewing perspective used
- 48 cross-links are added to 28 cards, so adjacent concepts mentioned in the body text can be opened directly

## 2026-11-27
### [NEV Knowledge Atlas] All 110 cards deepened in content
- Each card adds standard numbers, unit-bearing values and failure criteria; average body length rises to 3,500 characters
- All 110 cards align section by section between Chinese and English, with a plain-language explanation at the first occurrence of each technical term
- Figure view labels are standardised as cross-section, longitudinal section, orthographic projection, flow and curve; text within figures and layout are visually inspected card by card

## 2026-11-26
### Atlas size ceiling raised to leave room for content expansion
- The single-file size ceiling is raised to leave more headroom for future additions and deepened content
- Cause: after all 199 Motor Atlas cards were reworked to the L3 standard, the file size exceeded the old ceiling and the site could not be generated for a time
- First-screen load takes about 0.6 s; switching to a 20-card Motor topic renders the first frame in about 1.5 s (including initial figure drawing). This remains within the acceptable range for a single file, and the combined size of the five atlases still has headroom against the new ceiling

## 2026-11-26
### [Electric Machines Atlas] All 199 cards deepened to the L3 standard
- All 199 Chinese and English cards each add standard numbers, unit-bearing values and failure criteria card by card
- Body text totals 515,000 characters, averaging 2,587 characters; figures are redrawn and visually inspected card by card
- The number of cards failing the figure audit falls from 149 to 0

## 2026-11-24
### Fix horizontal page shift when switching between the overview and a topic
- The appearance or disappearance of the vertical scrollbar no longer changes the available width; the top bar, main column and card grid keep fixed positions

## 2026-11-24
### Fix excessive spacing in the home info row on narrow screens
- On narrow screens the gap between the atlas name and its description is removed; card height is unchanged, and the card group does not jump when the selected state changes

## 2026-11-24
### Fix the top-bar Terms entry jumping to a stale topic
- When an atlas is entered from the home page and remains on the overview, clicking Terms opens that atlas's first topic; when on a regular topic, the current position is kept
- When a search is active, clicking Terms clears the search query and returns to the full list of that topic (previously it did not respond)

## 2026-11-24
### [Electric Machines Atlas] Meet the Motor topic reworked
- All 20 Chinese and English cards have their figures redrawn: labels at 13px, leader lines pointing to the component body, captions of 30 characters or fewer
- Boundary sentences and specific sources are added; the vague reference to an "industry handbook" is removed

## 2026-11-24
### [Electric Machines Atlas] Electromagnetic Basics topic reviewed
- All 24 Chinese and English cards are reviewed card by card: figures, captions, boundary sentences, sources and cross-links are kept consistent
- Targeted corrections to the galvanometer label and the zero-crossing displacement drawing

## 2026-11-24
### [Electric Machines Atlas] Permanent Magnet Synchronous Motor Principles topic reviewed
- All 24 Chinese and English cards are reviewed card by card: captions correspond one-to-one with figures, and boundary sentences are added
- Overlapping magnet labels are corrected, and formula symbols and units are unified

## 2026-11-24
### [Electric Machines Atlas] Stator and Windings topic reworked
- All 22 Chinese and English cards have their winding figures redrawn so that slots, teeth, pitch and phase belts can be read directly
- Slot fill factor is uniformly defined by net conductor area; boundary sentences and sources are added

## 2026-11-24
### [Electric Machines Atlas] Rotor and Permanent Magnets topic reworked
- All 20 Chinese and English cards have their magnetic circuit and magnetization figures redrawn: leader lines land on the component body, and text overlap is eliminated
- Boundary sentences and specific bibliographic sources are added; cross-links point to the physical chain

## 2026-11-24
### [Electric Machines Atlas] Mechanical Structure and Fits topic reworked
- All 26 Chinese and English cards have their fit and tolerance figures redrawn, covering tolerance zones, datums and dimension chains
- White text on dark backgrounds and clipped labels are corrected; boundary sentences and standard sources are added

## 2026-11-24
### [Electric Machines Atlas] Materials and Processes topic reworked
- All 18 Chinese and English cards have their process-chain figures redrawn: electrical steel, magnet powder, magnetization and die casting
- Boundary sentences and specific standard sources are added; vague expressions are removed

## 2026-11-24
### [Electric Machines Atlas] Selection and Design Flow topic reworked
- All 26 Chinese and English cards have their process and case figures redrawn: BOM, reviews, changes and cost
- Boundary sentences and sources are added; case-card cross-links are kept consistent

## 2026-11-24
### [Electric Machines Atlas] Testing, Standards and Failure topic reworked
- All 18 Chinese and English cards have their test and failure figures redrawn: IEC family, efficiency, vibration and failure chains
- Boundary sentences and standard sources are added; failure trees correspond to criteria item by item

## 2026-11-24
### [Electric Machines Atlas] Boundary sentences added to the guide overview
- The Chinese and English guide cards each add a boundary statement: coverage is limited to the reading route and arrival markers
- The topic list and the two reading modes remain unchanged

## 2026-11-23
### Overview item loses its border and aligns with topic items
- The Overview item at the top of the sidebar loses its border, background and padding, rendering as a single line of text rather than a box
- The row now matches the left edge and row height of the topic items below; it previously sat 6px to the right and is now aligned
- Whether the reader stays on the overview or on any topic, the positions of this row, the Topics heading and the first topic item remain unchanged
- The selected state changes only the brand colour and weight, without adding a fill block; hovering changes only the text colour slightly
- It keeps a 12px gap from the Topics heading
- On narrow screens the topic dropdown still uses the Overview → divider → topics grouping, and this item likewise has no border
- Landing position, selection rules, keyboard operation and clickable height are all unchanged

## 2026-11-23
### Overview and topics separated into independent items
- The Overview entry at the top of the sidebar becomes an independent item positioned above the Topics heading
- Only topics are listed under the Topics heading; the overview is no longer included
- In the narrow-screen topic dropdown, Overview comes first, followed by a divider and then the topic list
- Landing position after a click, selection highlight, topic count and order, and direct links are all unchanged

## 2026-11-23
### Overview becomes an independent item; changelog entry renamed
- The overview is no longer mixed into the topic list and is listed separately at the top of the list
- While on the overview, the page title and browser tab title both display "Overview"
- Custom overview names defined by each atlas no longer appear in the page title
- No topic is highlighted on the overview page; the Overview item itself is highlighted
- The top-bar label "Update" is renamed to "Changelog"; its position and click behaviour remain unchanged
- In the English interface the entry remains Changelog

## 2026-11-23
### Atlas entry now opens the overview directly; changelog entry restored on the home page
- Entering from a home-page atlas card, the switcher or a closing-section button now lands on that atlas's overview
- Previously the entry jumped directly to a topic, making the overview unreachable
- Links that open a specific card or topic directly still go straight to the corresponding location
- The home-page top bar retains the "Changelog" entry for browsing the site-wide log at any time; "Terms" and "Self-test" are still not shown
- Categories are adjusted to "All / Feature updates / Content updates"
- Product and feature changes are classified as feature updates; card additions and content revisions are classified as content updates

## 2026-11-23
### [Craft Knowledge Atlas] Process overview renamed and restructured
- The title is changed from "Guide" to "Craft Knowledge Atlas Overview", matching the brand name
- The body is restructured into four sections: "What it covers", "How to read", "Topic list" and "Where to start"
- Card counts for all eight process families are listed at once
- The starting entry provides three specific links
- The overview diagram becomes a five-stop journey of a single part
- Text in the diagram is enlarged to a readable size

## 2026-11-23
### [Auto Electronics Atlas] Electronics overview renamed and restructured
- The title is changed from "Atlas Overview" to "Automotive Electronics Knowledge Atlas Overview", matching the brand name
- The body is restructured into four sections: "What it covers", "How to read", "Topic list" and "Where to start"
- Card counts for all eight technical topics are listed at once
- The starting entry provides three specific links
- The overview diagram becomes a five-step learning chain
- Text in the diagram is enlarged to a readable size

## 2026-11-23
### [Materials Atlas] Materials overview renamed and restructured
- The title is changed from "Materials Atlas Guide" to "Materials Knowledge Atlas Overview", matching the brand name
- The body is restructured into four sections: What it covers, How to read, Topic list, Where to start
- The total card count of the atlas and the counts for the seven material families are added
- The overview diagram becomes a five-family schematic
- Text in the diagram is enlarged to a readable size

## 2026-11-23
### [Electric Machines Atlas] Two guides merged into the Motor Knowledge Atlas Overview
- "How to use this atlas" and "From zero to reading a design" are merged into one overview card
- The five-stage route, each stage's arrival marker and the two reading modes are consolidated on the same card
- The overview diagram becomes the five-stage route
- Text in the diagram is enlarged to a readable size
- Existing cross-links pointing to "From zero to reading a design" now point to the overview
- The atlas's card count is reduced from 200 to 199

## 2026-11-23
### [Electric Machines Atlas] Ten cards revised: drawing conventions, dimensions and captions
- Card 314 (reluctance torque) is rewritten in full
- Targeted revisions to nine cards: 344, 318, 212, 232, 220, 238, 306, 206 and 346
- The d/q drawing convention is unified (d-axis to the right, q-axis upward), with symbol units and dimension chains completed
- The torque condition in 344 is corrected, and 346 is re-sourced to Chapter 7
- Eight further fixes: 318 curve baseline, 344 q-axis and reference axis, 220 N-pole, 306 scope
- 238 leader lines, 346 caption, 232 field-weakening link and 212 dimension chain are corrected in step

## 2026-11-23
### [NEV Knowledge Atlas] Overview renamed and reading structure unified
- The title is changed from "Atlas Overview" to "NEV Knowledge Atlas Overview", matching the brand name
- The body is restructured into four parts: content overview, reading method, topic list and getting-started entries
- The topic list presents nine topics in three layers, each with its card count
- The starting entry lists three specific links
- The overview diagram is adjusted to a five-stop technical spine
- Text in the diagram is enlarged to a readable size

## 2026-11-22
### [Electric Machines Atlas] Five foundation cards rewritten: magnetic field, magnetic circuit and torque
- Five cards are rewritten in both Chinese and English, including 200 Magnetic Fields and Field Lines and 202 Magnetic Circuits and Reluctance
- Three cards are rewritten in full: 226 Generation of Torque, 300 PMSM Body Overview and 312 Torque Equation
- Body text is reordered as "physical object and experiment → physical picture → formula"
- Real cross-section and field diagrams are added, with verifiable sources
- 200 / 202 / 226 / 300 receive targeted additions of captions, units, N/S poles and the lever arm definition

## 2026-11-22
### [Electric Machines Atlas] Remaining 42 cards rewritten: symbols and figure notes
- The remaining 42 cards across two topics rewritten, 42 in Chinese and 42 in English
- 314 left unchanged
- Each card rewritten to the 12-section structure, following the reading path from physical object to image to formula
- Symbols now carry units, figure notes correspond one to one with body text, and sources are verifiable

## 2026-11-21
### v1.8.0 Five-atlas collection: Automotive Electronics and Electric Machines
- New "Auto Electronics Atlas": 160 entries across 9 topics, covering automotive-grade chips through electronics manufacturing and testing
- New "Electric Machines Atlas": 200 entries across 10 topics, covering motor types, PMSM principles, structure and fits, design and validation
- The five-atlas collection covers new energy vehicles, materials, craft, automotive electronics and electric machines, with Chinese and English entries paired one to one

## 2026-11-21
### Home page redesigned as a product landing page
- The home page changed from a single-screen "pick an atlas" view to a full landing page divided top to bottom into five sections
- The hero places the headline, one-line description and two buttons on the left, and five cards fanned along an arc plus a counter strip on the right
- Hovering a card selects it; cards do not scale, straighten or move to the top
- A fixed row below the cards shows the name, description, entry count and topic count; description length no longer affects the layout of the card group
- Each of the five feature tiles runs a 3–5 second looping demo that plays when scrolled into view and stops when scrolled out, and is also visible on touch devices
- Cards support keyboard and touch operation and auto-rotate after about 4.7 seconds of inactivity; dark mode and both Chinese and English interfaces are supported

## 2026-11-21
### Home page: two to five atlases arranged in a single row
- Two to five atlases are placed side by side in a single row, no longer stacked in two rows
- On narrow screens the row switches to horizontal scrolling with card snapping, showing one card plus part of the adjacent card per screen
- With four or five atlases, card font size and topic labels step down one level so that text inside cards is no longer clipped
- With five atlases, windows 1024–1199 px wide keep the single horizontal scrolling row; from 1200 px the cards are fixed side by side
- In that width range, scrolling to the far left shows the first card in full, not clipped by the container edge
- Automotive electronics and electric machines each receive their own icon

## 2026-11-21
### [Electric Machines Atlas] Atlas established: 200 motor cards added
- 200 Chinese cards and 200 English cards across 10 topics

## 2026-11-20
### [Auto Electronics Atlas] Atlas established: 160 automotive electronics cards added
- 160 Chinese cards and 160 English cards across 9 topics

## 2026-11-19
### v1.7.0 Third atlas: Craft Knowledge Atlas
- New "Craft Knowledge Atlas": 166 process entries across 9 topics, explaining the processes that turn materials into parts
- Topics are grouped by process family: Casting 17, Forming 20, Machining 26, Joining 25, Plastics and Composites 24, Additive Manufacturing 11, Heat Treatment and Modification 21, Finishing and Inspection 21
- Chinese and English entries are paired one to one; the top-bar card stack switches directly to this third atlas
- Source material: the source project "Craft Atlas" v2.4.0 (display package dated 2026-11-15)

## 2026-11-19
### Home page changed to a centred card display
- The home page title and the entire card group are centred, with equal left and right margins rather than biased to the left
- Atlas cards use a larger, taller card ratio; two cards side by side fit exactly one desktop screen
- Card summaries are fixed at two lines, with entry counts and topic areas aligned vertically across atlases
- With three to five atlases in the collection, cards are arranged in one or two rows according to the actual count, with no empty slots reserved
- With three atlases side by side, cards shrink according to window height so laptops and short desktop screens need no full-page scrolling
- The card group for three atlases has wider side margins and sits centred on the page
- Atlas cards are vertically centred in the viewport, leaving no blank space at the bottom in short windows
- Title and subtitle form a separate section, retaining the title band above, with cards starting in the next section
- The atlas card stack at the top left of the home page stays expanded as a hint that atlases can be switched here

## 2026-11-19
### [Craft Knowledge Atlas] Atlas established: 166 process cards added
- 166 Chinese cards and 166 English cards added in pairs across 9 topics

## 2026-11-18
### v1.6.0 Multi-atlas collection home page
- Opening the site first enters an atlas selection page with one card per atlas, no longer entering the default atlas directly
- Each card shows the topic scope of that atlas; selecting one enters it
- The top-bar card stack panel adds "Back to Home" at the top, allowing atlas switching at any time
- With only one atlas, the selection page is skipped and that atlas opens directly

## 2026-11-18
### Topic previews added to home page cards
- Each atlas card on the home page lists the first few topics and indicates the number of remaining topics
- Users can understand the main content of an atlas without entering it

## 2026-11-16
### Collection home page and portrait atlas cards
- Opening the site first displays an atlas selection page, with one card per atlas
- Cards use a portrait layout and the entire card is clickable to enter

## 2026-11-14
### v1.5.0 Knowledge Atlas: multi-atlas collection
- The product expanded from a single atlas to a **multi-atlas collection**: the site name and output are unified as "Knowledge Atlas", and the file name is changed to `KnowledgeAtlas.html`
- New "Materials Atlas": 924 material entries across 8 topics, switchable through the top-bar card stack
- Materials topics are grouped by material family: metals 201, plastics 182, functional and specialty 162, natural and building 102
- Entries, favorites and study progress are independent between atlases; interface language and light/dark mode settings remain unchanged
- The Materials atlas is a Chinese-only volume; in the English interface card body text still displays in Chinese
- Source material: the source project "Materials Atlas" v1.18.0 (2026-11-13)

## 2026-11-14
### Atlas switching improved and switcher hint added
- Switching to an atlas with many cards no longer blocks the whole page: the first screen renders first, with the rest filled in batches
- On first use, the top-left card stack expands once as a hint that atlases can be switched here
- After switching language, the current reading section is retained and the scroll position stays unchanged

## 2026-11-14
### [Materials Atlas] Atlas established: 924 material cards added
- 924 cards added under 8 topics: metals 201 / plastics 182 / functional and specialty 162 / natural and building 102 / ceramics and glass 94 / rubbers and elastomers 93 / composites 89 / overview 1
- Card body text, diagrams and sources remain unchanged; card numbers follow the original segment numbering (minimum 3 digits, step 2, maximum 2099)

## 2026-11-08
### Atlas panel adapted to narrow windows
- When the window narrows to phone width, the atlas panel no longer produces horizontal scrolling

## 2026-11-07
### v1.4.0 Atlas switcher
- The left side of the top bar is changed to an atlas card stack; clicking it expands the atlas list
- Selecting another atlas enters that atlas's default topic
- Entries, favorites and reading history are independent per atlas
- After switching atlases, interface language and light/dark mode remain unchanged

## 2026-11-06
### v1.3.7 Top bar interaction details
- The brand remains "NEV"; hovering shows the full name
- The brand underline is changed to a continuous line, and navigation items are distinguished by background blocks
- On icon hover, the two cards appear at offset angles
- The tooltip shown on brand hover is removed

## 2026-11-06
### v1.3.6 Content area and reading column narrowed
- On wide screens the content area uses a unified page width, with wider margins on both sides
- The reading page body column is narrowed, reducing characters per line from about 53 to about 48

## 2026-11-05
### v1.3.5 Full-width top bar on wide screens and single-entry sections
- The top bar spans the full width, flush with both sides of the window on wide screens
- In a section containing only one entry, the card is centred instead of shifted to the left

## 2026-11-05
### v1.3.4 Category switching and spacing
- Categories are switched via a dropdown pinned to the top, allowing section switching at any time
- The spacing between topics and categories is tightened
- The quick preview no longer flashes a blue selection background when it opens

## 2026-11-05
### v1.3.3 Search field and dropdown interaction improvements
- The search field height is reduced, decreasing its footprint in the top bar
- While the topic dropdown is open the page is locked, and scrolling inside the panel no longer moves the page

## 2026-11-05
### v1.3.2 Mobile layout adjustments
- The top bar is changed to three rows: brand full name, search field and navigation each occupy one row
- The topic directory is changed to a dropdown selection, so all ten topics fit on one screen
- The category bar is pinned to the top of the page, allowing the next category to be selected directly after a jump
- Fixed the issue of changelog timeline text overlapping the vertical line

## 2026-11-05
### v1.3.1 Mobile browsing fixes
- The top bar and content area are separated by a boundary, so the search field no longer sits against the top edge of the screen
- Topic and category rows use different styles, so clicks are no longer confused
- Quick preview is changed to open from the bottom with the list filling the screen, no longer blocking scrolling

## 2026-11-04
### v1.3.0 Interface and reading experience revisions
- Hover hints are unified to a single bubble style and no longer linger after the pointer passes over a control
- The entry count to the right of a topic title aligns with the first line, and long titles wrap evenly to avoid orphan characters
- Visual cards remove duplicate read and preview entry points; the browsing mode is switched from above the list
- On narrow screens quick preview is confined to the viewport, so the list and current entry can be viewed at the same time
- On touch devices the favorite, read-aloud, copy and back-to-top buttons are enlarged to 44 pixels
- Top-bar brand width adapts to text length, so long English names no longer obscure the search field and navigation

## 2026-10-28
### v1.2.0 Search field and interaction details
- The search field is changed to a pill shape with a white background and thin border; on focus the outline turns to the brand color
- A text cursor is shown when the pointer moves over the search field, making the input position easier to locate
- Hover hints are changed to rounded bubbles, replacing the browser default style
- The favorite button in quick preview gains hover feedback
- The "Last read" reminder bar above the list is removed

## 2026-10-28
### Interface elements and icon standards unified
- The search field font is unified with the rest of the site, and the focus state has a clear visual indicator
- Top bar and content area share the same left and right boundaries; language and theme controls are grouped by function
- Heading hierarchy, card spacing and line height are unified, keeping long-form layout consistent
- Read-aloud, close, favorite, back, paging and copy all use the same set of line icons

## 2026-10-28
### Improved transition between preview and full-text reading
- Full text opens from the right-side preview; returning preserves the original entry, list position and preview scroll position
- The top of the reading page provides section navigation and marks the current reading position with a thin line
- The detail page rearranges titles, definitions and diagrams; key points are presented as separate items and body text spacing is widened
- After switching language or viewing another entry, the previous search, favorites or preview can still be returned to

## 2026-10-28
### Desktop card layout and quick preview
- Desktop cards rearrange titles, whitespace and action areas; two-card groups no longer leave an empty column
- Quick preview added: select an entry on the left and view explanations and diagrams on the right, without repeatedly entering and leaving the detail page
- Preview supports arrow-key switching, favorites and Chinese/English switching, with one-click access to the full text
- Self-test retains the current round progress when switching language; keyboard menu and shortcut help interactions are improved

## 2026-10-26
### [NEV Knowledge Atlas] Entry information and data corrected
- "Intelligent Parking" corrected its national standard wording: the new national standard addresses driving-side automated driving, while a separate standard for automated parking is under development
- "Market Penetration" status data updated to September 2026: retail penetration 67%, reaching a new record high
- "Lithium Iron Phosphate" adds 2026 lithium price movements: a sharp rise followed by a pullback within the year, with the cost logic unchanged
- Multiple entries replaced dead source links, restoring further-reading links to working order
- "Lithium manganese iron phosphate" corrected the stated improvement of the second-generation Blade battery: the official "more than 5% higher than the first generation" is presented alongside media estimates of 35%–50%, noting that the denominator basis is unclear and the two cannot be compared directly

## 2026-10-25
### v1.1.0 Full interface refresh
- Site-wide layout reorganized: the reading area on wide screens is widened, entry pages remove the side table of contents, and body text is centred
- On phones and tablets the top bar is changed to two rows, with "Practice" and "Updates" entry points all clickable
- The paging floating control no longer obscures the table of contents or body text
- Appearance is changed to a three-mode cycle: follow system, light, dark (click the top-bar button twice in succession to switch to dark)
- File size reduced by about 10 KB, still a single offline-usable file; entry content unchanged, still ten topics, 110 items, bilingual Chinese and English

## 2026-10-11
### v1.0.0 Official public release
- The atlas is officially released to the public, with ten topics and 110 entries bilingual in Chinese and English
- Single-file offline use: download the single HTML file and open it directly to read, with no internet connection required and full functionality

## 2026-10-11
### Navigation, transition and accessibility improvements
- After opening the language or theme color overlay, navigating to another page automatically closes the overlay so it no longer remains
- When switching back and forth between Chinese and English, the current reading section stays in place without jumping up and down
- The first Tab key press focuses "Skip to main content", and focus outline styles are unified across all site controls
- After entering an entry from favorites or the update log, "← Back" returns to the source page
- When switching to the next entry on the detail page, the page returns to the top first before sliding, no longer transitioning diagonally
- On mobile, tapping a category in the directory highlights the same item as tapped, no longer misaligned

## 2026-10-09
### [NEV Knowledge Atlas] English edition covers the full site
- English versions added for the remaining fifty-seven entry cards, with text in diagrams translated accordingly
- In the English interface, all 110 entries across the site are presented in English
- Several English interface wordings are also unified: the English name of powertrain types, the terminology for vehicle mass, and the main-line steps of the career topic

## 2026-10-08
### Shared links gain a title and description
- The preview card of a shared link previously showed only one line, the template name; it now shows the atlas name and a one-line description

## 2026-10-08
### Mobile redesign and six interface fixes
- The narrow-screen top bar is changed to a single 60px row, and a bottom bar adds Entries / Practice / Updates / Favorites, so mobile no longer requires finding entry points through the directory
- At tablet widths (about 561–960), the Practice and Updates entry points are clickable normally
- On the practice page, the progress number updates after marking "Known" (it previously stayed at 0)
- When only one "Next" button remains on the detail page, it no longer stretches to the full row; the on-page table of contents moves below the title
- Card title font size is adjusted to no larger than section titles; small text in card diagrams is no longer shrunk excessively
- Sidebar counts, breadcrumbs and other hierarchy text are darkened by one step for improved contrast

## 2026-10-08
### [NEV Knowledge Atlas] Cognitive-layer English entries completed
- English versions added for the ten entries of "Market & Supply Chain", with text in diagrams translated accordingly
- In the English interface, all thirty entries of the three cognitive-layer topics are presented in English

## 2026-10-08
### [NEV Knowledge Atlas] Terminology notes added to three topics
- "Charging & Thermal", "ADAS & Chassis" and "Career & Skills Map" were checked card by card; terms such as PWM, TMS, GWP, CFD, DFMEA and APQP now have plain-language explanations nearby where they first appear
- Technical content and data definitions remain unchanged

## 2026-10-08
### [NEV Knowledge Atlas] Three-Electric topic English entries completed
- English versions added for the ten entries of "Three-Electric Overview", with text in diagrams translated accordingly
- In the English interface, this topic is presented entirely in English

## 2026-10-08
### [NEV Knowledge Atlas] Abbreviation notes added to the E/E Architecture topic
- Terms such as ECU, OTA, CRC, TDMA, UART, OBD, MIL, VIN and ASIL now have plain-language explanations nearby where they first appear
- Technical content and data definitions remain unchanged

## 2026-10-08
### [NEV Knowledge Atlas] Terminology notes added to the Traction Battery topic
- GWh, potential versus lithium, NMC and the Jahn-Teller effect now have plain-language explanations where they first appear; the opening of "Lithium Iron Phosphate" is rewritten as a concrete introductory sentence
- Technical content and data definitions remain unchanged

## 2026-10-08
### [NEV Knowledge Atlas] Terminology notes added to two entries
- "Attributable Net Profit" in "Supply Chain Map" and "IEA" in "Market Penetration" now have plain-language explanations nearby where they first appear
- Figures, dates and sources remain unchanged

## 2026-10-08
### [NEV Knowledge Atlas] Vehicle topic English entries increased to twelve
- English versions added for six entries — Vehicle Mass, Vehicle Development, Body Structure, Giga Casting, Vehicle Safety and Crash Testing — with text in diagrams translated accordingly
- In the English interface, all twelve entries of this topic are presented in English

## 2026-10-08
### [NEV Knowledge Atlas] Sources completed for the perception hardware entry
- The lidar price and installation rate mentioned in "Perception Sensors" now list specific sources

## 2026-10-07
### [NEV Knowledge Atlas] Plain-language terminology notes added to the Three-Electric topic
- The ten cards of "Three-Electric Overview" were checked one by one; terms such as SOC, CLTC, battery-depleted fuel consumption and low-grip road surfaces now have plain-language explanations where they first appear
- Technical content and data definitions remain unchanged

## 2026-10-07
### [NEV Knowledge Atlas] Vehicle topic English entries increased to six
- Three new English cards added — "Skateboard Chassis", "Vehicle Segments" and "Drag Coefficient" — with text in diagrams translated accordingly
- In the English interface, the first six entries of the "Vehicle & Platform" topic are presented in English

## 2026-10-07
### [NEV Knowledge Atlas] English edition extended to the Vehicle topic
- English versions added for the three entry cards "Vehicle Composition", "Powertrain Types" and "Vehicle Platform", with text in diagrams changed to English accordingly; the English volume now holds 24 entries
- Entries for the three cognitive-layer topics will be completed in batches

## 2026-10-07
### [NEV Knowledge Atlas] Plain-language introductions refined for E-Drive entries
- Each entry in the E-Drive & Motors topic opens with a plain-language introduction that first explains the three stages, the rotor and stator, and the interpreter and switch; plain-language notes are provided where technical terms appear; all 12 entries were reviewed individually: 6 rewritten and 6 already plain-language
- Technical content and data definitions are unchanged

## 2026-10-07
### [NEV Knowledge Atlas] Overview pages for all nine topics available in English
- After switching to English, entering any topic from the Overview displays its overview page in English; ten pages in total, including the Overview
- In "Voltage Platform", wording duplicated from the battery entry is consolidated into one sentence with a link; each entry retains its own calculations

## 2026-10-07
### [NEV Knowledge Atlas] Five topic overview pages available in English
- After switching to English, five overview pages — Overview, Vehicle & Platform, Three-Electric Overview, Market & Supply Chain, and Traction Battery — display directly in English
- The knowledge map on the Overview page is also in English: all nine topic names and the "Completed" markers appear in English

## 2026-10-06
### [NEV Knowledge Atlas] "Career & Skills Map" topic completed
- New "Industry Role Map": approaches role descriptions through organizational structure; roles with the same title have different responsibility scopes at OEMs, suppliers, and startups
- New "Motor Design Engineer" and "E-Drive System Integration Engineer": five work streams intersect on a single drawing; the system role owns boundaries while the component role owns parts
- New "Thermal Management Engineer", "NVH Engineer", and "Control Software Engineer": explain how three parties' requirements are arranged on one loop, the conversion of the noise ledger once masking disappears, and how requirements become controller code
- New "Test & Validation Engineer", "Vehicle Project Management", and "Quality & Supplier Management": respectively explain validation-plan effectiveness, managing gates rather than designs, and moving detection points earlier
- New "Capability Items & Self-Assessment" and "Career Transition & Skill Transfer": use a three-question self-assessment to identify the gap category, then calculate transferability before choosing a path
- The topic is complete with 11 entries; all nine topics in the Atlas are now complete
Includes: role-map, motor-design-role, edrive-system-role, thermal-role, nvh-role, controls-software-role, test-validation-role, project-management-role, quality-supplier-role, capability-self-assessment, career-transition

## 2026-10-06
### [NEV Knowledge Atlas] "ADAS & Chassis" topic completed
- New "ADAS Levels", "Perception Sensors", and "Perception & Planning Algorithms": explain the responsible party corresponding to each level, how sensors complement each other's blind spots, and the three-generation evolution of algorithms
- New "Smart Cockpit" and "Vehicle OS & Ecosystem": explain why cockpit and ADAS use separate computing platforms, and how one chip isolates multiple systems
- New "Steer-by-Wire" and "Brake-by-Wire": explain the path by which mechanical connections are replaced by electrical signals, and how steering feel and pedal feel are converted into calibrations
- New "Air Suspension & Active Suspension" and "Chassis Domain Control": explain damping and ride-height adjustment, and the unified orchestration of four actuators
- New "Chassis Tuning & Subjective Evaluation" and "Vehicle NVH": explain the mechanism by which parameters translate into subjective feel, and the rearrangement of the noise ledger once masking disappears
- New "Intelligent Parking": outline the function ladder from assistance to valet parking and the step-by-step transfer of responsibility
- The topic is complete with 12 entries; eight topics are now complete
Includes: adas-levels, sensor-suite, adas-algorithm, smart-cockpit, cockpit-os, steer-by-wire, brake-by-wire, air-suspension, chassis-domain, chassis-tuning, vehicle-nvh, intelligent-parking

## 2026-10-03
### [NEV Knowledge Atlas] "Charging & Thermal" topic completed
- New "AC Slow Charging & OBC", "DC Fast Charging", and "Charging Connectors & Protocols": explain on which side rectification occurs, and why a handshake precedes power delivery after plugging in
- New "Charging Curve & C-Rate" and "Supercharging & Megawatt Charging": explain why charging speed must be stated together with a state-of-charge window, and the difference between peak values and values achievable in real vehicles
- New "Battery Swapping" and "V2G & V2L": analyze the sticking points in battery-swapping standardization, and the bottlenecks of vehicles as mobile energy storage
- New "Vehicle Thermal Management", "Heat Pump & Cabin Heating", and "Thermal Coupling & Heat Reuse": explain why three heat sources connect to the same loop, and the sources of winter energy consumption
- New "Cold Weather & Winter Range" and "Vehicle Thermal Safety & Runaway Protection": break winter range into five accounts, and explain how the "no fire, no explosion" requirement was incorporated into mandatory standards
- The topic is complete with 12 entries; seven topics are now complete
Includes: ac-charging, dc-fast-charging, charging-protocol, charging-curve, megawatt-charging, battery-swap, v2g-v2l, thermal-management, heat-pump, thermal-coupling, cold-weather-strategy, thermal-safety

## 2026-10-02
### Multi-device adaptation: diagram clipping and touch button fixes
- Diagrams inside cards are no longer clipped on narrow phone screens or in the desktop two-column layout; the screen widths that previously showed clipping now display them in full
- On touch devices, including touch-screen laptops, the tappable area of top-bar buttons is enlarged to 44 pixels; mouse-operated devices are unaffected

## 2026-10-02
### Entry page "main-line position" empty box fixed
- The "main-line position" area on each entry page was previously a large empty box with only a small label in the top-left corner; it now centers the name and description of the current step
- The height of this area is reduced from 170 pixels to 92 pixels; the clickable steps below and the "current term is here" marker remain unchanged

## 2026-10-02
### [NEV Knowledge Atlas] "E/E Architecture" topic completed
- New "E/E Architecture Evolution", "Domain Controller", and "Zonal Architecture & Central Compute": outline the three steps of architecture evolution and what each step adds and saves
- New "CAN Bus" and "Automotive Ethernet": explain the differences between shared buses and switched networks, and the sections each is responsible for
- New "LIN & FlexRay" and "Wiring Harness & Connectors": explain the routing of slow-speed components such as windows and lighting, and the assembly challenges of wiring harnesses
- New "Functional Safety (ISO 26262)" and "Automotive Cybersecurity": explain how ASIL levels are determined, and distinguish between being attacked and internal faults
- New "Torque Request & Arbitration", "Power Distribution & Circuit Protection", and "Diagnostics & OBD": explain the operating process of three mechanisms — torque limiting, power distribution, and fault-code reading
- The topic is complete with 12 entries; six topics are now complete
Includes: eea-evolution, domain-controller, zonal-architecture, can-bus, automotive-ethernet, lin-flexray, wiring-harness, functional-safety, automotive-cybersecurity, torque-request, power-distribution, diagnostics-uds

## 2026-10-02
### [NEV Knowledge Atlas] "Traction Battery" topic completed
- New "Cell", "LFP", and "Ternary Lithium": explain cell hierarchy and the three major formats, and the choice between the safe-long-life and long-range orientations
- New "LMFP" and "Sodium-ion Battery": explain the upgrade path of adding manganese to raise voltage, and a new system that replaces the working ion and does not depend on lithium resources
- New "Pack Integration": covers the progression from modules to CTP to cell-to-body integration, and explains the benefits and costs of removing each structural layer
- New "Battery Management System (BMS)" and "Thermal Runaway": explain the causes of SOC estimation deviation, the cascading propagation of thermal runaway, and the interception requirements of the new national standard
- New "Battery Degradation" and "Battery & Voltage Platform": interpret degradation through the two clocks of cycle life and calendar life, and explain why the battery determines the voltage platform
- The topic is complete with 10 entries; five topics are now complete
Includes: battery-cell, lfp, ternary, lmfp, sodium-ion, pack-integration, bms, thermal-runaway, battery-degradation, battery-voltage

## 2026-10-02
### [NEV Knowledge Atlas] "Market & Supply Chain" topic completed
- New "Supply Chain Map" and "Vertical Integration": explain the layering of OEMs, Tier 1 and Tier 2 suppliers, and the aftermarket, and the division between in-house manufacturing and outsourcing
- New "Sales Metrics" and "Market Penetration": explain why wholesale, retail, and insurance-registration figures differ, and the difference between penetration rate and "share of EVs on the road"
- New "Price War & Cost Structure", "OEM Landscape", and "Going Global": explain the sources of price-cut costs, the division of OEMs into five camps, and the path from vehicle exports to overseas plant construction
- New "Policy-to-Spec Chain", "Business Metrics", and "Aftermarket": explain how policies translate into component indicators, how to interpret profit margins, and the businesses that follow vehicle sales
- The topic is complete with 10 entries; all three cognition-layer topics are now complete
Includes: supply-chain-map, vertical-integration, sales-metrics, market-penetration, price-war, oem-landscape, globalization, policy-to-spec, business-metrics, aftermarket

## 2026-10-02
### [NEV Knowledge Atlas] "Three-Electric Overview" topic completed
- New "Energy Flow": presents four paths — drive, regen, charging, and low voltage — in one diagram, and explains fast-charging principles from where rectification occurs
- New "Voltage Platform" and "Regenerative Braking": explain the benefits and costs of 800V, and the seamless division between electric regen and mechanical brakes
- New "Division of Labor and Key Metrics" and "Vehicle Control Unit": explain the first items to check when range, power, or charging is abnormal, and the entity that arbitrates in real time
- New "Three-Electric in PHEV & EREV" and "Dual-Motor & AWD": explain how the three-electric systems change when an engine is added, and why the auxiliary axle commonly uses an induction motor
- New "Thermal Windows", "HV & LV Electrical Systems", and "High-Voltage Safety": explain the three accounts of winter range loss, why the 12V battery is retained, and the four high-voltage safety defenses
- The topic is complete with 10 entries; the knowledge map on the Overview page is updated accordingly
Includes: energy-flow, voltage-platform, regen-braking, three-electric-division, vcu, hybrid-three-electric, dual-motor-awd, temp-window, lv-system, hv-safety

## 2026-10-01
### Mobile top bar rearranged; horizontal overflow eliminated
- Mobile pages previously overflowed in width and required horizontal scrolling; page width now fits the screen
- The top bar is now two rows: the upper row holds menu, brand, search, and light/dark toggle; the lower row holds Terms, Self-test, Changelog, Saved, and language
- The search box spans the full row — about 194px on a 360px-wide phone, where it was previously compressed to 26px and difficult to tap
- Mobile now includes entries for Self-test and Changelog; the language button label no longer wraps onto two lines

## 2026-09-29
### Language switching preserves reading position
- Switching between Chinese and English on the Changelog page no longer returns to the term list; it stays on the same page and switches content in place
- On long pages scrolled to the middle, switching the language stays in place and no longer returns to the top
- Switching language on an entry page no longer triggers the "switch entry" slide animation
- Related fixes: searching or tapping Saved from the Changelog, Self-test, or Compare page now correctly opens the search results or saved list

## 2026-09-29
### English version added to Changelog
- After switching to the English interface, Changelog entries (titles and details) display in English; previously only the page frame was in English
- Subsequent updates will be released in both Chinese and English; term cards within entries remain clickable

## 2026-09-29
### Browser tab titles completed for the English interface
- The browser tab titles for the Search, term-not-found, and Changelog pages now follow the interface language

## 2026-09-28
### English interface supports Chinese and pinyin search
- Chinese-keyword and pinyin searches in the English interface no longer miss entries; search results are identical in both interfaces
- For example, in the English interface, searching for the Chinese word for "permanent magnet" or ycdj finds the Permanent Magnet Synchronous Motor

## 2026-09-28
### English interface: top bar and Self-test page labels completed
- In the English interface, the top-bar items Terms, Self-test, and Changelog display as Terms / Self-test / Changelog
- The Self-test page now has a dedicated browser tab title, making it easier to identify among multiple open tabs

## 2026-09-27
### Entry open/close transition animations reworked
- When opening an entry, the card expands only into the top text title area and no longer enlarges and stretches the diagram along with it; the diagram fades in at its position in the body
- The title area at the top of the entry page is compressed to about half its previous height; reading order and interaction methods are otherwise unchanged

## 2026-09-27
### Return animation refined; switch button flicker fixed
- Returning from an entry to the list lands precisely at the position where the user left; it no longer scrolls an extra short distance; round-trip animations for edge cards are equally smooth
- When opening or refreshing an entry page, the Previous / Next buttons appear directly in the correct position instead of sliding in and flickering

## 2026-09-27
### Card title styling updated
- Card titles updated: the Chinese title uses a larger font size, and the English name is set in brand blue at a slightly smaller size, establishing a clear hierarchy
- Fixed an issue where title styles had not been applied: Chinese and English titles used to be crowded onto one line with no size distinction; they now render correctly in all topics
- In the English-only interface, the title hierarchy matches that of the Chinese interface

## 2026-09-27
### Mouse cursor styling updated
- The mouse cursor is updated to a brand-colored arrow that follows movement, switching to a brand-colored ring when hovering over buttons, links, and cards
- Arrow and ring transitions include a scaling animation; touch devices and environments with reduced-motion preference enabled use the system cursor automatically
- Selected text is highlighted in the brand color, changing automatically with the theme

## 2026-09-27
### Brand mark changed to a lightning bolt
- The top-left brand icon is replaced with a white lightning outline, echoing the "NEV" short name; the browser tab icon is updated accordingly
- The top-bar short name is changed to "NEV" (New Energy Vehicle)
- The cursor arrow shape and ring fill are fine-tuned

## 2026-09-27
### Brand icon and cursor styling completed
- The brand icon is upgraded to a two-tone brand gradient, with one version for each of the light and dark themes; the browser tab icon is updated accordingly
- Term pills on list cards and entry pages also use the brand-colored ring, unifying site-wide cursors to two forms: arrow and ring

## 2026-09-27
### Brand area expands on hover to reveal full name
- The top-bar brand area is now an icon plus short name; hovering smoothly expands the full name and subtitle

## 2026-09-27
### Page-switching stalls fixed
- Fixed an issue where clicking Changelog from the Self-test page did not switch pages: cross-page clicks are no longer misjudged as scroll-to-top on the current page
- Removed the zoom icon in the upper-right corner of detail-page diagrams; click-to-zoom remains functional
- Optimized the large title scroll animation on topic pages, keeping the transition to the top small title smooth

## 2026-09-27
### Self-test flashcards and entry comparison added
- New "Self-test" in the top bar: after selecting a topic, review with flashcards — recall first, then flip; cards not remembered reappear until all are remembered; progress is not recorded, and the user can leave at any time
- Diagrams support click-to-zoom: view annotation text in full screen, and exit by pressing Esc or clicking outside the diagram
- New "Compare": select another entry to view key points side by side; on mobile, the layout stacks vertically
- New print styles: interface elements are hidden automatically when printing or saving as PDF, and flashcards are formatted as static "term + answer" notes
- On mobile, the tappable height of buttons and list items is increased to 44px (unchanged on desktop)

## 2026-09-27
### Search and shortcut panel upgraded
- Search supports pinyin initials: typing ycdj retrieves the "PMSM" entry; entry names, English names, and aliases can all be matched, and terms with a one- or two-letter spelling deviation still match a close entry
- New shortcut panel: press ? or click "?" in the top bar to view all shortcuts
- New "Continue last time": records the last entry read (stored locally only), allowing one-click continuation on the next visit

## 2026-09-26
### v0.1.0 First phase complete: 12 E-Drive entries live
- Added two entries, "Efficiency Map" and "Traction Motor Evaluation Metrics", covering how to read constant-efficiency contours, the definition of the high-efficiency region share, and the national-standard assessment framework
- "E-Drive & Motors" becomes the first completed topic, with the learning main line connected throughout
- The site plan is set at 100–150 selected entries: deepen one topic first, then expand horizontally
- Motor assessment criteria updated to GB/T 18488-2024, adding a 30-minute continuous power assessment item
Includes: efficiency-map, motor-evaluation

## 2026-09-26
### Reading typography adjusted
- Introductory text now uses the same sans-serif font as the body text, improving readability at small sizes
- English letters and numerals now use the Manrope font, unifying glyphs such as PMSM and kW; the site remains fully usable offline
- Sidebar statistics numbers now display in the theme color

## 2026-09-26
### Changelog page: category filters and timeline added
- New category filters: "All / Feature Updates / New Terms" with one-click switching
- Entries now use a timeline layout, with dates and version badges arranged along a left rail
- "New Terms" cards now include a category name
- A one-line subtitle is added below the title

## 2026-09-26
### Changelog page: month navigation and statistics added
- New "Time navigation" on the left: jump quickly by month, with the current month highlighted while scrolling
- Three new statistics: number of iterations, total terms included, and cumulative improvement items
- A breadcrumb is added at the top; clicking the brand name returns to the Atlas
- Fixed an issue where clicking Changelog in the top bar while scrolled to the bottom did not return to the top

## 2026-09-26
### Changelog moved to a standalone page
- Changelog is now a standalone page: the topic directory is hidden on entry, and the body is centered at a constrained width
- Press / on any page to focus the search box (the existing Ctrl/⌘+K shortcut is retained)
- New "Back to top" button: appears after scrolling more than one screen
- Search now also covers the "Details" body text

## 2026-09-26
### Changelog feature released
- New "Changelog" page in the top bar, recording each addition and improvement in reverse chronological order
- "New Terms" cards can open the corresponding entry directly

## 2026-09-26
### [NEV Knowledge Atlas] "Vehicle & Platform" topic completed
- New "Body Structure": the roles of body-in-white, unibody vs body-on-frame, and safety-cage structures, and the impact of electrification on floor structure
- New "Giga Casting": a scheme merging dozens of stamped and welded parts into one aluminum casting, with cost savings and repair costs accounted separately
- New "Vehicle Safety": active/passive two-layer framework, regulations and ratings, and EV-specific high-voltage and battery safety dimensions (GB 38031-2025)
- New "Crash Testing & Ratings": explain how to interpret C-NCAP and CIASI ratings, and that results across agencies are not directly comparable
- The topic is complete with 12 entries; the learning path is updated accordingly
Includes: body-structure, giga-casting, vehicle-safety, crash-testing

## 2026-09-26
### [NEV Knowledge Atlas] "Vehicle & Platform" adds 4 entries
- New "Skateboard Chassis": an independent chassis that can swap bodies as a whole; explains its relationship with vehicle platforms and why it relies on by-wire control
- New "Drag Coefficient": explains the difference between Cd and CdA, its dominant role in high-speed energy consumption, and why "0.2-something" values cannot be compared directly
- New "Vehicle Mass": explains the three weight accounts, the sources of added weight in EVs, and why "heavier is safer" is one-sided
- New "Vehicle Development Process": explains the decisions made at each of the five stages, and why later changes cost more
- The topic now has 8 entries in total, with a new "Vehicle Metrics & Development" category
Includes: skateboard-chassis, drag-coefficient, vehicle-mass, vehicle-development

## 2026-09-26
### [NEV Knowledge Atlas] New topic "Vehicle & Platform" launched
- New "Vehicle Composition": explains the responsibilities of body, chassis, three-electric systems, cabin, and electronics
- New "Powertrain Types": uses two criteria to distinguish BEV, PHEV, EREV, and non-plug-in hybrids
- New "Vehicle Platform": explains how one platform derives multiple models, and the difference between native EV platforms and converted fuel-vehicle platforms
- New "Vehicle Segments": explains the basis for segmentation, why wheelbase is a hard metric, and how to judge EV "segment jumping"
- Topic introduction and Overview are updated accordingly; entries can be read in main-line order
Includes: vehicle-systems, powertrain-forms, car-platform, vehicle-segments

## 2026-09-26
### [NEV Knowledge Atlas] All technical entries available in English
- All 12 technical entries in "E-Drive & Motors" have English versions, with diagrams and in-diagram text translated accordingly
- Reviewed and corrected three data statements: the efficiency multiplication value, the silicon carbide power density figure, and the basis for the axial-flux efficiency comparison
- The English name of "Multi-in-One e-Drive" is standardized as Multi-in-One e-Drive

## 2026-09-25
### [NEV Knowledge Atlas] Two new entries: Silicon Carbide and Reduction Gear
- New "Silicon Carbide (SiC)": explains the loss difference versus IGBT and why it is tied to 800V platforms
- New "Reduction Gear": explains why a single gear ratio meets requirements, how the gear ratio is determined, and noise control methods
- The "What to learn next" main line extends to the evaluation system, forming a continuous reading path
Includes: sic-mosfet, reducer

## 2026-09-22
### [NEV Knowledge Atlas] New entry: Motor Control Unit (MCU)
- New "Motor Control Unit (MCU)": explains the conversion of DC into three-phase AC and the transmission path of torque commands
- Entries are written from a neutral, beginner-oriented perspective: data is tagged with time and source, and unverifiable content is explicitly noted
Includes: motor-controller

## 2026-09-20
### English reading support added
- The top-bar language menu supports switching between Chinese and English; all interface text is bilingual
- 7 technical entries in "E-Drive & Motors" have English versions, including English diagrams and interactive demos
- Untranslated entries automatically display in Chinese without affecting reading

## 2026-09-20
### Three reading-experience improvements
- Removed the read marker to keep lookups lightweight
- Fixed occasional diagonal transitions when switching entries; animation direction is restored
- Completed English interface translations for the save button, theme color menu, and other areas

## 2026-09-19
### Site launched with initial entries published
- Single-file site: works offline, with eight theme colors, light/dark modes, favorites, and search; all operations can be performed via keyboard
- The first 7 "E-Drive & Motors" entries are live; all nine topics have introductions, and the directory remains in the sidebar
- Detail pages support left/right switching along the learning main line; cross-links and "What to learn next" connect the reading path
Includes: edrive-system, multi-in-one-drive, pmsm, hairpin-motor, oil-cooled-motor, induction-motor, axial-flux-motor

## 2026-09-19
### In-page table of contents added for long entries
- Long entries now include a table of contents at the top of the body: click to scroll to a section, with the current subsection highlighted while scrolling
- Topic and category names support English and switch accordingly in the English interface
