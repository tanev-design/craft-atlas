/* ==========================================================================
   CRAFT ATLAS — I18N LOCALES PACK C (EL, RO, UK, JA)
   Native translations for Greek, Romanian, Ukrainian, and Japanese.
   ========================================================================== */

(function () {
  window.CRAFT_I18N = window.CRAFT_I18N || {};
  Object.assign(window.CRAFT_I18N, {
    el: {
      /* Navigation & Common */
      skipLink: "Μετάβαση στο περιεχόμενο",
      navAtlas: "Plinta",
      navGodMode: "Οδηγός God-Mode",
      navTools: "Εργαλεία (47)",
      navArticles: "Άρθρα",
      navHistory: "Ιστορία",
      catArtSketch: "Τέχνη & Σκίτσο",
      catArch: "Αρχιτεκτονική & Ιστορία",
      catBackend: "Backend & Συστήματα",
      catDevops: "Ασφάλεια, Git & DevOps",
      catAiEng: "AI Eng & Senior",
      eli5Tag: "ΣΚΕΨΟΥ ΤΟ ΣΑΝ:",
      lvlLabel: "ΕΠΙΠΕΔΟ:",
      lvlAll: "Όλα τα επίπεδα",
      lvlNewbie: "Αρχάριος",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Εργαστήρια",
      navAiPrompts: "AI Prompts",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Γλωσσάρι (660)",
      navRoadmap: "Οδικός Χάρτης",
      themeTitle: "Εναλλαγή Σκοτεινού / Φωτεινού Θέματος",
      chooseLangLabel: "Επιλογή Γλώσσας",
      menuLabel: "Μενού",

      /* Hero */
      heroBadgeNew: "ΝΕΟ",
      heroPill: "30 Βήμα-προς-Βήμα Prompts Παραγωγής για Ιστοσελίδες ->",
      heroTitle: "Ο οπτικός άτλας δεξιοτεχνίας για AI web designers",
      heroLead: "Κατακτήστε 660 πραγματικούς όρους σε γραφιστική, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, ασφάλεια Supabase/Stripe και SEO/AIO/GEO χωρίς να γράφετε κώδικα χειροκίνητα.",
      heroCopyPill: "$ Αντιγραφή Προδιαγραφής Παραγωγής 1 Γραμμής",
      ctaLabs: "Άνοιγμα 9 Εργαστηρίων",
      ctaPrompts: "30 Prompts Παραγωγής",
      ctaRoadmap: "Πλάνο Βήμα-προς-Βήμα",
      ctaGlossary: "Επιστροφή στο Γλωσσάρι (660)",
      copiedShort: "Αντιγράφηκε!",

      /* Hero Showcase */
      scTabTokens: "60-30-10 Tokens",
      scTabChecks: "Αυτοέλεγχος Browser",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "ΕΤΟΙΜΟ ΓΙΑ ΠΑΡΑΓΩΓΗ",
      scTokTitle: "Ορυκτό Χαρτί + Ομόκεντρο Βάθος",
      scTokDesc: "Πειθαρχημένος καμβάς 60% ηρεμίας, 30% υπερυψωμένες επιφάνειες καρτών και 10% φωτεινή έμφαση κοβαλτίου χαρίζουν κύρος τόσο στο Φωτεινό όσο και στο Σκοτεινό θέμα.",
      sw60: "60% Φόντο",
      sw30: "30% Επιφάνεια",
      sw10: "10%",
      scKpiContrast: "Αντίθεση",
      scKpiRadii: "Ακτίνες",
      scKpiConcentric: "Ομόκεντρες",
      scKpiTheme: "Θέμα",
      scKpiZeroFouc: "Μηδέν FOUC",
      scChkTitle: "Ελέγξτε Κάθε Οθόνη Πριν τη Δημοσίευση",
      scChkDesc: "Η σωστή καθοδήγηση AI δεν σταματά στα 1440px desktop. Ελέγξτε tablet 768px, κινητό 390px, μέγεθος στόχων αφής, δακτυλίους εστίασης και διατήρηση θέματος στην πλοήγηση Πίσω/Εμπρός.",
      scChk1Desc: "0px οριζόντια κύλιση σε όλες τις ενότητες",
      scChk2Desc: "Όλα τα κουμπιά & σύνδεσμοι >= 44x44px",
      scChk3Desc: "Μηδενικό τρεμόπαιγμα σε ανανέωση ή Πίσω",
      scVitTitle: "Ταχύτητα κάτω από 2 Δευτερόλεπτα & Μηδενικό Άλμα Διάταξης",
      scVitDesc: "Προφορτώστε κρίσιμα υποσύνολα WOFF2, ορίστε fetchpriority=\"high\" στο μέσο LCP του hero, κλειδώστε ρητά width/height στις εικόνες και κινήστε αυστηρά ιδιότητες GPU compositor.",
      scVitClsNote: "Μηδέν Μετατόπιση",
      scGeoTitle: "Κατάταξη στο Google & Αναφορές σε AI Αναζήτηση",
      scGeoDesc: "Συνδυάστε περιλήψεις Answer-First 40-60 λέξεων κάτω από περιγραφικά H2 με σημασιολογικούς πίνακες σύγκρισης, συνδεδεμένες οντότητες JSON-LD @graph, κανόνες AI bots και /llms.txt.",
      scGeoSchema: "Σχήμα",
      scGeoConnected: "Συνδεδεμένο",
      scGeoBots: "GEO Bots",
      scGeoOpen: "Ανοιχτά",
      scGeoIndex: "Ευρετήριο",
      scGeoAiReady: "Έτοιμο για AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Κανόνας Ευανάγνωστου Κειμένου",
      cheat1Rule: "Ελάχιστο κείμενο 16px, ύψος γραμμής 1.55-1.65, μέγιστο 65 χαρακτήρες ανά γραμμή.",
      cheat2Label: "Κατώφλι Αντίθεσης WCAG",
      cheat2Rule: "Το κανονικό κείμενο καλύπτει 4.5:1 αντίθεση. Μεγάλοι τίτλοι και εικονίδια 3:1.",
      cheat3Label: "Στόχος Αφής Fitts",
      cheat3Rule: "Κάθε κουμπί αφής, chip και σύνδεσμος πλοήγησης έχει >= 44px ύψος σε κινητό.",
      cheat4Label: "Κίνηση GPU Ease-Out",
      cheat4Rule: "Κινήστε μόνο transform & opacity με ease-out. Απαγορεύονται μετατοπίσεις διάταξης.",
      cheat5Label: "Πήχης Ταχύτητας Παραγωγής",
      cheat5Rule: "Γρήγορη φόρτωση Hero (LCP), μηδέν μετατόπιση (CLS 0), άμεσο κλικ (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Δείτε το χάσμα ανάμεσα στο γενικό AI αποτέλεσμα και την παραγωγική τελειότητα",
      storiesSub: "Κάντε κλικ στους διαδραστικούς διακόπτες μέσα σε κάθε κάρτα για να δείτε πώς η πειθαρχημένη μηχανική μεταμορφώνει την όψη, την ταχύτητα και τις μετατροπές.",
      story1Title: "Εντοπίστε κρυφά σφάλματα όψης & θέματος πριν τους χρήστες",
      story1Desc: "Οι ωμές AI δημιουργίες αφήνουν συχνά λευκά φλας θέματος στην αλλαγή σελίδας, υπερχειλίσεις στα 390px, αργές εικόνες hero και χαμηλή αντίθεση. Κάντε κλικ για εναλλαγή μεταξύ 1ου Γύρου και Διόρθωσης Παραγωγής.",
      storyAuditHead: "Έλεγχοι Browser & Θέματος",
      storyAuditBtnFix: "Εκτέλεση Διόρθωσης Παραγωγής ->",
      storyAuditBtnRaw: "Εμφάνιση Θεμάτων 1ου Γύρου",
      storyAuditR1: "1ος Γύρος (Ωμό Αποτέλεσμα AI)",
      storyAuditR2: "2ος Γύρος (Διορθωμένο)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Η ταχύτητα και η οπτική ιεραρχία πολλαπλασιάζουν τις μετατροπές",
      story2Desc: "Κάθε δευτερόλεπτο που αφαιρείται από το Largest Contentful Paint και κάθε άλμα διάταξης που εξαλείφεται ανεβάζουν τη διατήρηση χρηστών στο κινητό. Συγκρίνετε ένα βαρύ πρότυπο με μια λιτή κατασκευή παραγωγής.",
      storyPerfBtnUnopt: "Σύγκριση Μη Βελτιστοποιημένου Προτύπου",
      storyPerfBtnOpt: "Εφαρμογή Βελτιστοποίησης Παραγωγής ->",
      storyPerfHead: "Τηλεμετρία Παραγωγής",
      storyPerfSub: "Δεδομένα Κινητού 7 Ημερών",
      kpiLcpSpeed: "Ταχύτητα LCP",
      kpiClsShift: "Μετατόπιση CLS",
      kpiConversion: "Μετατροπή",
      dayMon: "Δευ", dayTue: "Τρί", dayWed: "Τετ", dayThu: "Πέμ", dayFri: "Παρ", daySat: "Σάβ", daySun: "Κυρ",

      /* Prompt Fork Comparison */
      promptsTitle: "Ίδιο μοντέλο AI. Εντελώς διαφορετικό προϊόν.",
      promptsSub: "Το ακριβές λεξιλόγιο δεξιοτεχνίας και οι σαφείς οδηγίες βήμα-προς-βήμα εξαλείφουν τα ερασιτεχνικά πρότυπα από την πρώτη κιόλας δημιουργία.",
      forkSharedLabel: "ΚΟΙΝΟΣ ΣΤΟΧΟΣ",
      forkSharedGoal: "Κατασκευάστε ένα γρήγορο, υψηλής μετατροπής site SaaS ή στούντιο που ξεχωρίζει σε desktop και κινητό 390px, υποστηρίζει άψογο dark mode και κατατάσσεται σε Google και AI αναζήτηση.",
      forkBadPill: "Ασαφές Prompt 1 Γραμμής",
      forkBadQuote: "\"Φτιάξε μου ένα ωραίο μοντέρνο website με animations, dark mode και SEO.\"",
      forkBad1: "Προεπιλεγμένη μωβ διαβάθμιση πίσω από κεντραρισμένο γενικό κείμενο",
      forkBad2: "3 ίδια κουτιά εικονιδίων με κενά κλισέ",
      forkBad3: "Λευκό φλας οθόνης κατά την πλοήγηση σε σκοτεινή λειτουργία",
      forkBad4: "Υπερχείλιση κινητού 390px + ασυμπίεστες εικόνες 4MB",
      forkBad5: "Απουσία JSON-LD Schema, καρτών OG και κεφαλίδων CSP",
      forkWinPill: "Prompt Παραγωγής Βήμα-προς-Βήμα",
      forkWinQuote: "\"Βήμα 1: 60-30-10 tokens + zero-FOUC head boot. Βήμα 2: Ατμοσφαιρικό hero + τυπογραφία clamp(). Βήμα 3: 390px & στόχοι αφής 44px. Βήμα 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSP headers.\"",
      forkWin1: "Ιεραρχία επιφανειών επιπέδου γκαλερί (ορυκτό χαρτί ή οψιδιανός)",
      forkWin2: "Ομόκεντρο κάδρο, διακριτικό κόκκο φιλμ, απτική απόκριση 60fps",
      forkWin3: "Zero-FOUC θέμα + συγχρονισμός μνήμης Πίσω/Εμπρός",
      forkWin4: "1.1s LCP, 0.00 CLS, επαληθευμένη αντίθεση WCAG 2.2 AA",
      forkWin5: "Πλήρες SEO/AIO/GEO + κεφαλίδες ασφαλείας Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Όλα (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Γραφιστική",
      catWeb: "Web & Κίνηση",
      catUiux: "UI / UX & CRO",
      catSeo: "Τεχνικό SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Παραγωγή & Ασφάλεια",
      catIcm: "Workspace / ICM",
      descGraphic: "Τυπογραφία, kerning, CMYK/RGB/Pantone, ξάκρισμα εκτύπωσης (bleed), διάνυσμα έναντι ράστερ, κόκκος φιλμ και οπτικό κάδρο.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions και Zero-FOUC.",
      descUiux: "Ψυχολογία Gestalt, νόμοι Fitts & Hick, WCAG 2.2 AA, Optimistic UI, Skeleton loaders και φόρμες υψηλής μετατροπής.",
      descSeo: "Υγιεινή ανίχνευσης/ευρετηρίασης, Search Intent, Θεματικά Clusters, συνδεδεμένο Schema JSON-LD @graph και Core Web Vitals.",
      descAiSearch: "AI Overviews, αναφορές ChatGPT & Perplexity, πρόσβαση OAI-SearchBot, συνέπεια οντοτήτων, llms.txt και SXO.",
      descAiWork: "Κεφαλίδες ασφαλείας CSP & HSTS, caching Brotli/Edge CDN, Vercel/Cloudflare DNS, αναλυτικά GDPR και παράδοση έργου.",

      /* 9 Visual Labs */
      labsTitle: "9 Διαδραστικά Οπτικά Εργαστήρια",
      labsSub: "Κάθε διάγραμμα είναι μαθηματικά πιστό στις προδιαγραφές web και εκτύπωσης. Σύρετε τα ρυθμιστικά και αλλάξτε προεπιλογές για να νιώσετε τη δεξιοτεχνία ζωντανά.",
      tab1: "Τυπογραφία & Εκτύπωση",
      tab2: "Box Model & Πλέγμα",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokens",
      tab5: "Αναζήτηση & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "Καμπύλες Κίνησης",
      tab8: "Ιεραρχία & CRO",
      tab9: "Γεννήτρια OKLCH",
      lab1SampleHead: "Τυπογραφική Τέχνη & Ρυθμός",
      lab1SampleBody: "Το βέλτιστο μήκος γραμμής σώματος (Measure) παραμένει μεταξύ 55 και 75 χαρακτήρων (ch) με διάστιχο 1.55 έως 1.65. Οι μεγάλοι τίτλοι σφίγγουν καθαρά με letter-spacing -0.02em έως -0.04em.",
      lab1Size: "Μέγεθος Τίτλου",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Διάστιχο (line-height)",
      lab1Measure: "Μήκος Γραμμής (Measure)",
      lab1Print1: "Κρατήστε λογότυπα & κείμενο εντός της πράσινης ασφαλούς ζώνης.",
      lab1Print2: "Επεκτείνετε τα φόντα έως το περιθώριο κοπής (bleed) των 3mm.",
      lab2Sizing: "box-sizing (σύγκριση ακριβούς γεωμετρίας)",
      lab2Width: "Δηλωμένο πλάτος",
      lab2Padding: "Εσωτερικό περιθώριο (Padding)",
      lab2Border: "Περίγραμμα (Border)",
      lab2Margin: "Εξωτερικό περιθώριο (Margin)",
      lab3PreviewTitle: "Ισορροπία 60-30-10 & Ζωντανή Αντίθεση WCAG",
      lab3PreviewDesc: "Το κυρίως κείμενο (16px) απαιτεί αντίθεση >= 4.5:1 (WCAG AA). Κρατήστε την έμφαση αυστηρά για τα κύρια CTAs.",
      lab3Cta: "10% Έμφαση CTA",
      lab3Ratio: "ΛΟΓΟΣ ΑΝΤΙΘΕΣΗΣ",
      lab3Presets: "Έτοιμες Παλέτες 60-30-10",
      lab3Preset1: "Ορυκτό Κοβάλτιο",
      lab3Preset2: "Σκοτεινός Οψιδιανός",
      lab3Preset3: "Βοτανικό",
      lab3Preset4: "Κοραλλί Σήματος",
      lab3Ink: "Χρώμα Κειμένου HEX",
      lab3Bg: "Χρώμα Φόντου HEX",
      lab4Prox: "Εγγύτητα",
      lab4ProxD: "Μόνο η απόσταση ομαδοποιεί στοιχεία καθαρά, χωρίς βαριά κουτιά γύρω από τα πάντα.",
      lab4Sim: "Ομοιότητα",
      lab4SimD: "Το ίδιο χρώμα και σχήμα δηλώνουν αμέσως κοινή λειτουργία ή κατάσταση.",
      lab4Clos: "Κλειστότητα (Kanizsa)",
      lab4ClosD: "Ο εγκέφαλος αντιλαμβάνεται πλήρες σχήμα ακόμη κι όταν δεν σχεδιάζεται περίγραμμα.",
      lab4Cont: "Συνέχεια",
      lab4ContD: "Το μάτι ακολουθεί φυσικά ομαλές γραμμές ροής σε διατάξεις και γραφήματα.",
      lab4Fig: "Μορφή / Φόντο",
      lab4FigD: "Ο ισχυρός τονικός διαχωρισμός φέρνει καθαρά μπροστά τους διαλόγους και τις κάρτες.",
      lab4Com: "Κοινή Περιοχή",
      lab4ComD: "Μια διακριτική απόχρωση φόντου ομαδοποιεί στοιχεία ταχύτερα από έντονα περιγράμματα.",
      lab4Tokens: "Καταρράκτης Design Tokens 3 Επιπέδων",
      lab4Fitts: "Νόμος του Fitts (Στόχος Αφής)",
      lab5Info: "Ενημερωτικό Ερώτημα",
      lab5Comm: "Εμπορική Σύγκριση",
      lab5Trans: "Τοπικό / Αγορά Τώρα",
      lab5SeoH: "Οργανική Κατάταξη",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Αναφορές LLM",
      lab5CeoH: "UX & Μετατροπή",
      lab5CwvTitle: "Core Web Vitals (Ακριβή Όρια)",
      lab5Lcp: "LCP (Φόρτωση)",
      lab5Inp: "INP (Απόκριση)",
      lab5Cls: "CLS (Οπτική Σταθερότητα)",
      lab6Title: "1D Flexbox έναντι 2D CSS Grid",
      lab6Desc: "Χρησιμοποιήστε Flexbox για γραμμές ενός άξονα και σειρές κουμπιών· CSS Grid για 2D Bento διατάξεις και αρχιτεκτονική σελίδας.",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Στήλες",
      lab6Gap: "Απόσταση Πλαισίου (Gap)",
      lab7Linear: "Linear (Ρομποτική: αποφύγετε στο UI)",
      lab7EaseIn: "Ease-In (Αισθάνεται νωθρή στο κλικ)",
      lab7EaseOut: "Ease-Out (Καθαρό πρότυπο UI)",
      lab7Spring: "Απτική Ελαστική Υπέρβαση",
      lab7Title: "Δείτε Γιατί το Ease-Out Κερδίζει σε Κάθε UI",
      lab7Desc: "Και οι 4 δίσκοι τερματίζουν ακριβώς στο ίδιο χιλιοστό του δευτερολέπτου, όμως το Ease-Out μοιάζει ακαριαίο επειδή αντιδρά από το 1ο καρέ.",
      lab7Dur: "Διάρκεια Μετάβασης",
      lab7Btn: "Εκκίνηση Αγώνα (Σύγκριση Καμπυλών)",
      lab8BeforeBtn: "Πριν: Ισοβαρής Ακαταστασία",
      lab8AfterBtn: "Μετά: Ιεραρχία Von Restorff",
      lab8Sub: "Ίδιο κείμενο & τιμές: αλλάζει μόνο η οπτική ιεραρχία.",
      lab8Rec: "Προτεινόμενο",
      lab8NoteBefore: "ΠΡΙΝ: Ίσα βάρη, ανταγωνιστικά περιγράμματα, μηδενικό σημείο εστίασης: οι επισκέπτες διστάζουν (Νόμος του Hick) και φεύγουν.",
      lab8NoteAfter: "ΜΕΤΑ: Καθαρή αντίθεση κλίμακας, εστίαση Von Restorff, εγκράτεια έμφασης 60-30-10 και ευανάγνωστα αποτελέσματα.",
      lab9Title: "Γεννήτρια Φωτεινών & Σκοτεινών Tokens OKLCH",
      lab9Desc: "Σύρετε μία γωνία Απόχρωσης (Hue) για να παράγετε αμέσως αντιληπτικά ισορροπημένα CSS tokens για Φωτεινό χαρτί, Σκοτεινό οψιδιανό και ζωηρή έμφαση.",
      lab9Hue: "Γωνία Απόχρωσης Brand (0-360°)",
      lab9Chroma: "Χρωματικότητα Έμφασης (Chroma)",
      lab9Copy: "Αντιγραφή Light & Dark CSS Tokens",
      lab9Copied: "Αντιγράφηκαν τα CSS Tokens!",

      /* Launch Gate */
      gateTitle: "Διαδραστικό Production Launch Gate",
      gateSub: "Τσεκάρετε κάθε τεχνική πύλη που ήδη περνά το site σας. Έπειτα αντιγράψτε ένα αυτόματο AI prompt βήμα-προς-βήμα που διορθώνει ΜΟΝΟ όσα απομένουν.",
      gateScoreLabel: "ΒΑΘΜΟΣ ΕΤΟΙΜΟΤΗΤΑΣ",
      gateCopyFix: "Αντιγραφή AI Fix Prompt για Ανεξέλεγκτες Πύλες",
      gateReset: "Επαναφορά Λίστας",
      gateReadyAll: "16/16 Έτοιμο για Δημοσίευση!",
      gateCopiedPrefix: "Αντιγράφηκε το Fix Prompt!",
      gateRemainingTpl: "{done}/{total} Πέρασαν — απομένουν {left}",
      gateTrackVisual: "Όψη & Θέμα",
      gateTrackSpeed: "Ταχύτητα & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Ασφάλεια & Λανσάρισμα",

      /* Prompts Studio */
      bpTitle: "30 Prompts Παραγωγής για Ιστοσελίδες",
      bpSub: "Καθαρά prompts 5 βημάτων σχεδιασμένα για εντυπωσιακά sites, Next.js + Tailwind v4, δωρεάν GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO και κεφαλίδες ασφαλείας.",
      bpViewAll: "Άνοιγμα Prompt Studio (Όλα τα 30 + Ζωντανή Προσαρμογή)",
      promptsPageTitle: "30 AI Prompts Παραγωγής Ιστοσελίδων",
      promptsPageLead: "Συμπληρώστε τα στοιχεία του έργου σας μία φορά παρακάτω και κάθε πλάνο ενημερώνεται ζωντανά. Καλύπτει εντυπωσιακές κατασκευές, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO και Playwright CI.",
      promptsSearchPh: "Αναζήτηση βημάτων: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Όνομα",
      varNicheLabel: "[NICHE] Κλάδος",
      varAudienceLabel: "[AUDIENCE] Κοινό",
      varMoodLabel: "[MOOD] Οπτικός Τόνος",
      varProjectPh: "π.χ. Atelier Solis",
      varNichePh: "π.χ. αρχιτεκτονικό στούντιο",
      varAudiencePh: "π.χ. ιδιοκτήτες & ιδρυτές",
      varMoodPh: "π.χ. αρχιτεκτονικό ορυκτό χαρτί + κοβάλτιο",
      pCatAll: "Όλα (30)",
      pCatBuild: "01. Εντυπωσιακή Κατασκευή",
      pCatCraft: "02. Διαδραστικότητα & Κίνηση",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Ταχύτητα & Vitals",
      pCatUx: "05. Κινητά & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Παραγωγή & Λανσάρισμα",
      promptLangNote: "Αγγλικό Prompt (Βελτιστοποιημένο για AI)",
      copyBtn: "Αντιγραφή Prompt",
      copiedBtn: "Αντιγράφηκε!",
      emptyPrompts: "Δεν βρέθηκαν prompts για",

      /* Gallery */
      gal1Title: "Γραφιστική Τέχνη & Συστήματα Χρώματος",
      gal1Sub: "CMYK, Pantone, Bleed, Οπτική Ιεραρχία",
      gal2Title: "Συστήματα UI & Διαδραστική Τέχνη",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Χώρος, Πλέγματα & Ταχύτητα",
      gal3Sub: "Subgrid, Κίνηση 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Μήτρα Σύγχρονης Αναζήτησης: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Ακριβείς διαφορές μεταξύ των κλάδων αναζήτησης και μετατροπής και τι βελτιστοποιείτε σε πραγματικά sites.",
      thAcronym: "Ακρωνύμιο",
      thFullName: "Πλήρες Όνομα",
      thSurface: "Επιφάνεια",
      thOptimize: "Τι Βελτιστοποιείτε",
      thKpi: "Βασικός Δείκτης KPI",
      mxSeoOpt: "Υγιεινή Crawl/Index, Core Web Vitals, ιεραρχία On-Page, Schema JSON-LD, Θεματικά Clusters και backlinks.",
      mxSeoKpi: "Κατατάξεις, Κλικ, CTR",
      mxAioOpt: "Περιλήψεις Answer-First 40 έως 60 λέξεων αμέσως κάτω από H2, καθαρές λίστες HTML και τεκμηρίωση E-E-A-T.",
      mxAioKpi: "Αναφορές σε AI Overview",
      mxGeoOpt: "Επαληθεύσιμα μεγέθη, πίνακες σύγκρισης HTML, Entity Schema (sameAs), AI retrieval bots και /llms.txt.",
      mxGeoKpi: "Μερίδιο Αναφορών LLM",
      mxCeoOpt: "Συστηματικές εξειδικευμένες δημοσιεύσεις (Pillar + Cluster + διαδραστικά εργαλεία) που τροφοδοτούν SEO και GEO.",
      mxCeoKpi: "Θεματικό Κύρος",
      mxSxoOpt: "Ταχύτητα φόρτωσης < 1.8s, καθαρό mobile UI, φόρμες χωρίς τριβή και ξεκάθαρη οπτική ιεραρχία.",
      mxSxoKpi: "Ποσοστό Μετατροπής (%)",

      /* Encyclopedia */
      glossaryTitle: "Πλήρης Εγκυκλοπαίδεια: 660 Όροι Δεξιοτεχνίας & Τεχνολογίας",
      glossarySub: "Αναζητήστε 660 πραγματικές έννοιες σε γραφιστική, Next.js App Router, GSAP, Tailwind v4, Three.js, συστήματα Big-Tech, Supabase RLS, Stripe και SEO/AIO/GEO.",
      searchPlaceholder: "Αναζήτηση 660 όρων: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "ΚΑΤΑΚΤΗΜΕΝΟΙ",
      loadMore: "Φόρτωση Περισσότερων Όρων",
      showAll: "Εμφάνιση Όλων (660)",
      practiceTag: "ΣΤΗΝ ΠΡΑΞΗ / AI:",
      emptyTerms: "Δεν βρέθηκαν όροι για",

      /* FAQs */
      faqTitle: "Συχνές ερωτήσεις",
      faq1Q: "Χρειάζεται να γράφω κώδικα για να χρησιμοποιήσω το Plinta;",
      faq1A: "Όχι. Κάθε όρος, εργαστήριο και prompt 5 βημάτων είναι γραμμένο για σύγχρονους σχεδιαστές που καθοδηγούν εργαλεία AI (Antigravity, Claude, Cursor, Lovable, Bolt) χωρίς χειροκίνητο κώδικα.",
      faq2Q: "Είναι το Plinta 100% δωρεάν και ανοιχτού κώδικα;",
      faq2A: "Ναι. Διατίθεται υπό άδεια MIT χωρίς paywalls, χωρίς εγγραφές και χωρίς API keys. Όλα όσα διδάσκονται σε ακριβά μαθήματα σχεδιασμού τεκμηριώνονται ανοιχτά εδώ.",
      faq3Q: "Γιατί τα ίδια τα AI prompts παραμένουν στα Αγγλικά;",
      faq3A: "Ακόμη και όταν περιηγείστε σε οποιαδήποτε από τις 14 γλώσσες, τα αγγλικά πρότυπα prompts διασφαλίζουν ότι τα μοντέλα AI ακολουθούν προδιαγραφές CSS, WCAG, SEO και ασφάλειας με μέγιστη ακρίβεια.",
      faq4Q: "Πώς χρησιμοποιώ τον προσαρμογέα του Prompt Studio;",
      faq4A: "Ανοίξτε τη σελίδα AI Prompts, συμπληρώστε μία φορά Όνομα Έργου, Κλάδο, Κοινό και Οπτικό Τόνο, και και τα 30 πλάνα παραγωγής ενημερώνονται ζωντανά για αντιγραφή με 1 κλικ.",
      faq5Q: "Αποθηκεύει το Launch Gate την πρόοδό μου;",
      faq5A: "Ναι. Η λίστα ελέγχου, οι κατακτημένοι όροι, ο οδικός χάρτης, το θέμα και η γλώσσα παραμένουν αποθηκευμένα τοπικά στον browser μέσω localStorage χωρίς καμία παρακολούθηση.",
      faq6Q: "Μπορώ να χρησιμοποιήσω αυτά τα prompts με React, Next.js ή απλή HTML;",
      faq6A: "Ναι. Κάθε βήμα εστιάζει σε καθολικά πρότυπα web μηχανικής: tokens, ομόκεντρη διάταξη, Core Web Vitals, προσβασιμότητα, συνδεδεμένο Schema και κεφαλίδες ασφαλείας HTTP σε κάθε stack.",

      /* Resources & Footer */
      resourcesTitle: "36 Επίσημες Τεκμηριώσεις, Συστήματα Σχεδιασμού & Ανοιχτά Πρότυπα",
      resourcesSub: "Πρωτογενής τεκμηρίωση από Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare και W3C.",
      supportTitle: "Δημιουργήστε & δημοσιεύστε καλύτερα sites δωρεάν",
      supportDesc: "Ανοιχτή εκπαίδευση οπτικής δεξιοτεχνίας για σύγχρονους AI web designers. Εξερευνήστε τα 30 prompts παραγωγής, ακολουθήστε το πλάνο 7 φάσεων ή δώστε αστέρι στο GitHub.",
      btnGithubRepo: "Αποθετήριο GitHub",
      footerResources: "Πόροι",
      footerProject: "Έργο",
      footerFaq: "Συχνές Ερωτήσεις",
      footerTag: "Ανοιχτός Οπτικός Οδηγός 14 Γλωσσών για Σύγχρονους AI Web Designers",
      footerLegal: "Άδεια MIT · Μηδενική Παρακολούθηση · Χωρίς Paywalls",

      /* Roadmap & 404 */
      roadmapTitle: "Οδικός Χάρτης Εξειδίκευσης 7 Φάσεων Βήμα-προς-Βήμα",
      roadmapLead: "Ακολουθήστε την ακριβή μαθησιακή ακολουθία για σύγχρονους AI σχεδιαστές που παραδίδουν ολοκληρωμένα έργα παραγωγής χωρίς χειροκίνητο προγραμματισμό.",
      progressPlan: "ΠΡΟΟΔΟΣ ΠΡΟΓΡΑΜΜΑΤΟΣ",
      errTitle: "HTTP 404: Σελίδα Εκτός Πλέγματος",
      errDesc: "Αυτή η διεύθυνση URL δεν υπάρχει. Η καθαρή αρχιτεκτονική παραγωγής επιστρέφει αληθή κατάσταση 404 με άμεση ισοτιμία θέματος και καθαρές διαδρομές επιστροφής.",
      errBack: "Επιστροφή στο Plinta",

      nonBgNotice: "Το περιβάλλον, τα 9 εργαστήρια, το Launch Gate, οι συχνές ερωτήσεις, οι τίτλοι/εξηγήσεις των prompts και η επισκόπηση του οδικού χάρτη έχουν μεταφραστεί στα Ελληνικά, ενώ τα τεχνικά πρότυπα AI prompts και οι αναλυτικοί ορισμοί των 660 όρων παραμένουν στα διεθνή Αγγλικά για μέγιστη ακρίβεια.",

      auditBefore: [
        { k: "theme-fouc", d: "Λευκό φλας κατά την αλλαγή σελίδας σε dark mode", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Οριζόντια μπάρα κύλισης (+28px) σε πλάτος 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Η εικόνα Hero χρησιμοποιεί loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Η αντίθεση δευτερεύοντος κειμένου είναι 3.2:1 (απαιτείται 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Λείπει ρύθμιση κεφαλίδων ασφαλείας CSP ή HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Ενεργό script εκκίνησης στο head + συγχρονισμός bfcache", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Μηδενική υπερχείλιση σε 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + προφόρτωση WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Όλα τα κείμενα & σκοτεινές επιφάνειες >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff έτοιμα", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Zero-FOUC script εκκίνησης Dark/Light στο <head> + συγχρονισμός bfcache pageshow",
        g2: "Πειθαρχημένα χρωματικά tokens 60-30-10 & ομόκεντρες ακτίνες περιγράμματος",
        g3: "Μηδενική οριζόντια υπερχείλιση στα 390px και 320px + στόχοι αφής 44px",
        g4: "Αντίθεση WCAG 2.2 AA (>= 4.5:1) & ορατοί δακτύλιοι :focus-visible",
        g5: "Η εικόνα Hero LCP έχει fetchpriority='high' (ποτέ lazy-load)",
        g6: "Ρητά width/height σε όλες τις εικόνες & μετρικά ευθυγραμμισμένες γραμματοσειρές (CLS 0)",
        g7: "Μεταβάσεις μόνο σε GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Αυτοφιλοξενούμενα υποσύνολα γραμματοσειρών WOFF2 + αναβεβλημένα (defer) JS scripts",
        g9: "Μοναδικό <title>, <meta description>, canonical & 1200x630 Open Graph",
        g10: "Συνδεδεμένο σχήμα JSON-LD @graph (Organization + WebSite + FAQ)",
        g11: "Περιλήψεις H2 Answer-First 40-60 λέξεων + σημασιολογικοί πίνακες σύγκρισης HTML",
        g12: "robots.txt (ρυθμισμένα AI bots), sitemap.xml & /llms.txt",
        g13: "Κεφαλίδες Ασφαλείας HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Επώνυμη σελίδα 404 + ελεγμένη φόρμα επικοινωνίας με honeypot anti-spam",
        g15: "Μηδέν εκτεθειμένα API keys/.env αρχεία & καθαρό .gitignore",
        g16: "Επαληθευμένο HTTPS SSL, αναλυτικά με σεβασμό απορρήτου & υποβολή στο Search Console"
      },

      prompts: {
        p01: {
          title: "Κατασκευή Εμβληματικού Website Βήμα-προς-Βήμα (Επιπέδου Βραβείων)",
          why: "Ένα σαφές σχέδιο 5 βημάτων που καθοδηγεί κάθε AI coding agent από λευκό φάκελο σε ένα συνεκτικό website επιπέδου γκαλερί χωρίς γενικά πρότυπα."
        },
        p02: {
          title: "Ατμοσφαιρική Ενότητα Hero με Πλαισιωμένη Ζωντανή Προεπισκόπηση",
          why: "Σχεδιάζει μια αξέχαστη πρώτη οθόνη συνδυάζοντας διακριτική υφή ορίζοντα, μνημειώδη τυπογραφία, αιωρούμενη γυάλινη πλοήγηση και διαδραστικό πλαίσιο προεπισκόπησης."
        },
        p03: {
          title: "Αρχιτεκτονική Φωτεινού & Σκοτεινού Θέματος Χωρίς Σφάλματα (Zero-FOUC)",
          why: "Εξαλείφει μόνιμα το τρεμόπαιγμα θέματος στην πλοήγηση πολλών σελίδων, στη μνήμη Πίσω/Εμπρός (bfcache) και στα ασύμβατα διαγράμματα SVG."
        },
        p04: {
          title: "Χαρακτηριστικό Μνημειώδες Footer με Ατμοσφαιρική Λάμψη",
          why: "Μετατρέπει το κάτω μέρος του site σε μια εμβληματική τελική ζώνη με καθαρή πλοήγηση, προτροπή μετατροπής και λογότυπο πλήρους πλάτους."
        },
        p05: {
          title: "Εναλλασσόμενες Ενότητες Ιστορίας Κάρτα-σε-Κάρτα με Διαδραστικά Οπτικά",
          why: "Αντικαθιστά τα βαρετά κείμενα με εναλλασσόμενες διαιρέσεις 50/50 που φιλοξενούν διαδραστικά mini-UI, ζωντανούς διακόπτες και ομόκεντρο κάδρο."
        },
        p06: {
          title: "Απτικές Μικρο-Αλληλεπιδράσεις 60fps & GPU Χορογραφία Κύλισης",
          why: "Προσθέτει απόκριση επιπέδου hardware σε κουμπιά, καρτέλες, αναδυόμενα παράθυρα και αποκαλύψεις κύλισης αυστηρά σε επίπεδα GPU με ασφάλεια reduced-motion."
        },
        p07: {
          title: "Διαδραστική Ενότητα Σύγκρισης Πριν vs. Μετά",
          why: "Δημιουργεί ένα κρυστάλλινο μπλοκ σύγκρισης (διακλάδωση από 1 prompt σε Ερασιτεχνικό έναντι Βελτιωμένου αποτελέσματος) που πείθει αμέσως."
        },
        p08: {
          title: "Διαδραστικό Ζωντανό Εργαλείο / Μικρο-Εφαρμογή (Χωρίς Εγγραφή)",
          why: "Δημιουργεί ένα διαδραστικό widget άμεσης απόκρισης (υπολογιστή, παραμετροποιητή ή οπτικοποιητή) που αυξάνει θεαματικά τη συμμετοχή και τα backlinks."
        },
        p09: {
          title: "Αναβάθμιση Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Βελτιστοποιεί συστηματικά την ταχύτητα φόρτωσης, την απόκριση και τη σταθερότητα διάταξης για σκορ 95-100 στο Lighthouse Mobile."
        },
        p10: {
          title: "Αυτοφιλοξενούμενη Τυπογραφία WOFF2 & Ρευστή Κλίμακα (Fluid Scale)",
          why: "Ρυθμίζει κοφτερή ρευστή τυπογραφία με τοπικές περικομμένες γραμματοσειρές WOFF2, μετρικά εναλλακτικά fallbacks και άψογο ρυθμό ανάγνωσης."
        },
        p11: {
          title: "Αγωγός Προσαρμοστικών Μέσων (AVIF/WebP, srcset, Αφίσες Βίντεο)",
          why: "Εξαλείφει τα υπερμεγέθη αρχεία πολυμέσων με παράδοση AVIF/WebP, πλάτη srcset και ελαφριές αφίσες βίντεο."
        },
        p12: {
          title: "Δίαιτα Κώδικα Παραγωγής & Εκκαθάριση Εξαρτήσεων",
          why: "Αφαιρεί αχρησιμοποίητο CSS, βαριά πακέτα τρίτων και περιττά DOM wrappers ώστε το frontend να γίνει ελαφρύ, γρήγορο και συντηρήσιμο."
        },
        p13: {
          title: "Επανασχεδιασμός Ακριβείας για Κινητά 390px & 320px",
          why: "Εγγυάται ότι κάθε ενότητα, πίνακας, header και modal λειτουργεί φυσικά σε οθόνες 390px και 320px χωρίς καμία οριζόντια περικοπή."
        },
        p14: {
          title: "Πλήρης Προσβασιμότητα WCAG 2.2 AA & Πλοήγηση Πληκτρολογίου",
          why: "Θωρακίζει την αντίθεση, την πλοήγηση πληκτρολογίου, τις καταστάσεις ARIA, τη διαχείριση εστίασης και τα σημασιολογικά ορόσημα για WCAG 2.2 AA."
        },
        p15: {
          title: "Κείμενα Υψηλής Μετατροπής & Αναβάθμιση Ροής Χωρίς Τριβή (CRO)",
          why: "Εξαλείφει τις ασαφείς AI εκφράσεις, οξύνει τη σαφήνεια αξίας, βελτιστοποιεί την ιεραρχία CTA και αφαιρεί εμπόδια από τις φόρμες."
        },
        p16: {
          title: "Πλήρεις Οριακές Καταστάσεις: Skeletons Φόρτωσης, Κενό, Σφάλμα & 404",
          why: "Τελειοποιεί κάθε πραγματική οριακή κατάσταση—skeletons, κενή αναζήτηση, σφάλματα φόρμας και επώνυμη σελίδα 404—ώστε το προϊόν να δείχνει ολοκληρωμένο."
        },
        p17: {
          title: "Πλήρες Τεχνικό SEO, Meta Tags, Open Graph & Ρύθμιση Sitemap",
          why: "Οργανώνει καθαρή τεχνική ανίχνευση, μοναδικούς τίτλους/περιγραφές, canonicals, κάρτες 1200x630, robots.txt και XML sitemaps."
        },
        p18: {
          title: "Αρχιτεκτονική Συνδεδεμένου Schema JSON-LD (@graph) Οντοτήτων",
          why: "Δημιουργεί ένα καθαρό, διασυνδεδεμένο Schema.org JSON-LD @graph που συνδέει το brand, τον ιστότοπο, τις υπηρεσίες και τις FAQ χωρίς σφάλματα."
        },
        p19: {
          title: "Αρχιτεκτονική GEO & AIO για Αναφορές σε AI Αναζήτηση",
          why: "Δομεί επικεφαλίδες, περιλήψεις Answer-First, πίνακες σύγκρισης, δικαιώματα crawlers και /llms.txt ώστε οι μηχανές AI να αναφέρουν το brand σας."
        },
        p20: {
          title: "Καθαρό Πολυγλωσσικό Σύστημα (i18n) με Άμεση Εναλλαγή",
          why: "Συνδέει ένα καθαρό λεξικό UI με επιλογέα σημαιών, αποθηκευμένη προτίμηση γλώσσας, άμεσες ενημερώσεις DOM και μηδέν αμετάφραστα υπολείμματα."
        },
        p21: {
          title: "Κεφαλίδες Ασφαλείας Παραγωγής & Κανόνες Caching (Vercel / Cloudflare)",
          why: "Παράγει έτοιμες κεφαλίδες ασφαλείας HTTP και αμετάβλητους κανόνες edge caching για Vercel, Cloudflare Pages ή Netlify."
        },
        p22: {
          title: "Φόρμα Επικοινωνίας Παραγωγής (Επικύρωση, Anti-Spam, Παράδοση)",
          why: "Συνδέει μια φόρμα επικοινωνίας με προσβάσιμη επικύρωση, προστασία honeypot, serverless αποστολή email και σαφή ανατροφοδότηση χρήστη."
        },
        p23: {
          title: "Αμείλικτος Έλεγχος Πριν τη Δημοσίευση & Άμεση Διόρθωση Σφαλμάτων",
          why: "Υποχρεώνει το AI να εγκαταλείψει τις φιλοφρονήσεις, να ελέγξει κάθε αρχείο για πραγματικά σφάλματα, να τα ιεραρχήσει και να τα διορθώσει όλα μαζί."
        },
        p24: {
          title: "Ζωντανή Δημοσίευση, Προσαρμοσμένο DNS, Αναλυτικά & Παράδοση Πελάτη",
          why: "Δημιουργεί έναν αδιάβροχο οδηγό κυκλοφορίας από Git -> Vercel/Cloudflare, ρυθμίσεις DNS/SSL, αναλυτικά απορρήτου και τεκμηρίωση παράδοσης."
        },
        p25: {
          title: "Αρχιτεκτονική Παραγωγής Next.js App Router + Tailwind CSS v4",
          why: "Ακολουθεί την επίσημη τεκμηρίωση Next.js 15/16 και Tailwind v4: RSC εξ ορισμού, ελάχιστο client JS, next/font, next/image και δυναμικές OG κάρτες."
        },
        p26: {
          title: "Δωρεάν Σουίτα GSAP (ScrollTrigger + SplitText + Flip) & Lenis",
          why: "Χορογραφεί animations επιπέδου πρακτορείου συγχρονισμένα με το Lenis, επιβάλλοντας gsap.context(), matchMedia() και ασφάλεια reduced-motion."
        },
        p27: {
          title: "3D Hero Three.js / React Three Fiber (Draco, KTX2 & Μηδέν VRAM Leaks)",
          why: "Παραδίδει ένα ομαλό, ελαφρύ διαδραστικό 3D hero με συμπίεση Draco + KTX2, όριο dpr, rendering κατ' απαίτηση, πλήρες dispose() και WebP fallback."
        },
        p28: {
          title: "Supabase Postgres RLS + Ιδοδύναμα Stripe Webhooks & Resend",
          why: "Θωρακίζει την αυθεντικοποίηση SaaS, το Postgres Row Level Security, τα επαληθευμένα Stripe billing webhooks και τα email συναλλαγών."
        },
        p29: {
          title: "Φινίρισμα Big-Tech & Senior Κοινότητας (C.R.A.P., Πλέγμα 8px & Edge Cases)",
          why: "Εφαρμόζει πρότυπα τελειοποίησης από Apple HIG, Stripe και Linear: αυστηρό διάστημα 4/8px, C.R.A.P., πολυεπίπεδες σκιές και ακραία edge cases."
        },
        p30: {
          title: "Playwright E2E, Οπτική Παλινδρόμηση & GitHub Actions CI/CD",
          why: "Ρυθμίζει αυτοματοποιημένους ελέγχους Playwright, στιγμιότυπα πολλαπλών οθονών και πύλη ποιότητας GitHub Actions πριν την παραγωγή."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Εβδομάδες 1 έως 2",
          title: "Θεμέλια Οπτικής Δεξιοτεχνίας & Γραφιστικής",
          summary: "Πριν κυνηγήσετε κόλπα λογισμικού ή οπτικές τάσεις, κατακτήστε τους πέντε διαχρονικούς πυλώνες: τυπογραφία, ιεραρχία, συστήματα πλέγματος, χρώμα και αρνητικό χώρο. Διέπουν εξίσου αφίσες, ταυτότητες, εφαρμογές και ιστοσελίδες."
        },
        "phase-2": {
          weeks: "Εβδομάδες 3 έως 4",
          title: "UI Τέχνη, Auto Layout, Στοιχεία & Design Systems",
          summary: "Μεταβείτε από στατικές εικόνες στη συστηματική μηχανική διεπαφών. Κατακτήστε το χωρικό πλέγμα 8px, τα design tokens, τις διαδραστικές καταστάσεις στοιχείων και τον έλεγχο αντίθεσης WCAG."
        },
        "phase-3": {
          weeks: "Εβδομάδες 5 έως 6",
          title: "Ψυχολογία UX, Αρχιτεκτονική Πληροφορίας & Δοκιμές Χρηστικότητας",
          summary: "Αυτό ξεχωρίζει τους διακοσμητές από τους υψηλής αξίας product designers. Μάθετε την ψυχολογία αποφάσεων, τις ροές χωρίς τριβή, τους ευριστικούς ελέγχους και τις πραγματικές δοκιμές χρηστικότητας."
        },
        "phase-4": {
          weeks: "Εβδομάδες 7 έως 8",
          title: "Αρχιτεκτονική Web, Ευχέρεια HTML/CSS, Κίνηση & Απόδοση",
          summary: "Ακόμη κι αν ειδικεύεστε στο design, η κατάκτηση του Semantic HTML, του CSS Box Model, των Grid/Flexbox, της ρευστής τυπογραφίας clamp() και των Core Web Vitals πολλαπλασιάζει την αξία σας."
        },
        "phase-5": {
          weeks: "Εβδομάδες 9 έως 10",
          title: "Πλήρης Κατάκτηση SEO: Τεχνικό, On-Page & Off-Page",
          summary: "Κατανοήστε πώς οι μηχανές αναζήτησης ανιχνεύουν, αποδίδουν, ευρετηριάζουν και κατατάσσουν σελίδες. Ένα πανέμορφο site χωρίς οργανική ορατότητα είναι μια πινακίδα στην έρημο."
        },
        "phase-6": {
          weeks: "Εβδομάδες 11 έως 12",
          title: "AIO, GEO, CEO / SXO & Ανώτερη Διαδικασία Πελατών",
          summary: "Ενώστε κάθε δεξιότητα στην πιο περιζήτητη ικανότητα σήμερα: κατασκευή sites και μηχανών περιεχομένου που κατατάσσονται στο Google, αναφέρονται από ChatGPT/Perplexity/Gemini και μετατρέπουν επισκέπτες σε έσοδα."
        },
        "phase-7": {
          weeks: "Εβδομάδες 13 έως 14",
          title: "Σύγχρονος AI Web Designer (Χωρίς Κώδικα): Από το Brief στο Ζωντανό Site",
          summary: "Όλα όσα χρειάζεστε για να παραδίδετε αυτόνομα ολοκληρωμένα websites επιπέδου πρακτορείου με AI agents χωρίς χειροκίνητο κώδικα: προδιαγραφές DESIGN.md, ροές MCP, Git, Vercel/Cloudflare, DNS, φόρμες, αναλυτικά GDPR και παράδοση."
        }
      }
    },

    ro: {
      /* Navigation & Common */
      skipLink: "Sari la conținut",
      navAtlas: "Plinta",
      navGodMode: "Ghid God-Mode",
      navTools: "Unelte (47)",
      navArticles: "Articole",
      navHistory: "Istorie",
      catArtSketch: "Artă și Schiță",
      catArch: "Arhitectură și Istorie",
      catBackend: "Backend și Sisteme",
      catDevops: "Securitate, Git și DevOps",
      catAiEng: "AI Eng și Senior",
      eli5Tag: "GÂNDEȘTE-TE LA EL CA LA:",
      lvlLabel: "NIVEL:",
      lvlAll: "Toate nivelurile",
      lvlNewbie: "Începător",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Laboratoare",
      navAiPrompts: "Prompturi AI",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glosar (660)",
      navRoadmap: "Plan de studiu",
      themeTitle: "Comută tema Întunecată / Luminoasă",
      chooseLangLabel: "Alege limba",
      menuLabel: "Meniu",

      /* Hero */
      heroBadgeNew: "NOU",
      heroPill: "30 de Prompturi Pas-cu-Pas pentru Site-uri de Producție ->",
      heroTitle: "Atlasul vizual de măiestrie pentru web designeri AI",
      heroLead: "Stăpânește 660 de termeni reali din design grafic, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, securitate Supabase/Stripe și SEO/AIO/GEO fără să scrii cod manual.",
      heroCopyPill: "$ Copiază Specificația de Producție pe 1 Linie",
      ctaLabs: "Deschide 9 Laboratoare",
      ctaPrompts: "30 Prompturi Producție",
      ctaRoadmap: "Plan Pas-cu-Pas",
      ctaGlossary: "Înapoi la Glosar (660)",
      copiedShort: "Copiat!",

      /* Hero Showcase */
      scTabTokens: "Tokeni 60-30-10",
      scTabChecks: "Autoverificare Browser",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "GATA DE PRODUCȚIE",
      scTokTitle: "Hârtie Minerală + Profunzime Concentrică",
      scTokDesc: "Un echilibru disciplinat de 60% pânză calmă, 30% suprafețe elevate de card și 10% accent cobalt luminos oferă autoritate vizuală atât în tema Luminoasă, cât și în cea Întunecată.",
      sw60: "60% Fundal",
      sw30: "30% Suprafață",
      sw10: "10%",
      scKpiContrast: "Contrast",
      scKpiRadii: "Raze",
      scKpiConcentric: "Concentrice",
      scKpiTheme: "Temă",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Verifică Fiecare Ecran Înainte de Lansare",
      scChkDesc: "Direcționarea AI de calitate nu se oprește la desktop 1440px. Inspectează tableta 768px, mobilul 390px, dimensiunea zonelor tactile, inelele de focus și persistența temei la navigarea Înapoi/Înainte.",
      scChk1Desc: "0px derulare orizontală în toate secțiunile",
      scChk2Desc: "Toate butoanele și linkurile >= 44x44px",
      scChk3Desc: "Zero clipire la reîncărcare sau butonul Înapoi",
      scVitTitle: "Viteză sub 2 Secunde & Zero Salt de Layout",
      scVitDesc: "Preîncarcă subseturile critice WOFF2, setează fetchpriority=\"high\" pe imaginea LCP din hero, blochează explicit width/height pe imagini și animează strict proprietăți GPU compositor.",
      scVitClsNote: "Zero Deplasare",
      scGeoTitle: "Clasează-te în Google & Obține Citări în Căutarea AI",
      scGeoDesc: "Combină rezumate Answer-First de 40-60 de cuvinte sub titluri H2 descriptive cu tabele semantice de comparație, entități conectate JSON-LD @graph, reguli pentru boți AI și /llms.txt.",
      scGeoSchema: "Schemă",
      scGeoConnected: "Conectată",
      scGeoBots: "Boți GEO",
      scGeoOpen: "Deschiși",
      scGeoIndex: "Index",
      scGeoAiReady: "Gata pentru AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regula Textului Lizibil",
      cheat1Rule: "Text de minimum 16px, înălțime de linie 1.55-1.65, max. 65 caractere pe rând.",
      cheat2Label: "Pragul de Contrast WCAG",
      cheat2Rule: "Textul normal atinge 4.5:1 contrast; titlurile mari și pictogramele ating 3:1.",
      cheat3Label: "Țintă Tactilă Fitts (Mobil)",
      cheat3Rule: "Fiecare buton, chip și link de navigare are cel puțin 44px înălțime pe mobil.",
      cheat4Label: "Mișcare GPU Ease-Out",
      cheat4Rule: "Animează doar transform și opacity cu ease-out; interzice salturile de layout.",
      cheat5Label: "Standard Viteză Producție",
      cheat5Rule: "Hero rapid (LCP), zero deplasare (CLS 0), răspuns instantaneu la clic (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Vezi diferența dintre rezultatul AI generic și măiestria de producție",
      storiesSub: "Apasă comutatoarele interactive din fiecare card pentru a vedea cum ingineria disciplinată transformă aspectul, viteza și conversia.",
      story1Title: "Prinde erorile ascunse de aspect și temă înaintea utilizatorilor",
      story1Desc: "Generările AI brute lasă adesea flash-uri albe la schimbarea paginii, depășiri subtile la 390px, imagini hero leneșe și contrast slab. Comută mai jos între Runda 1 și Pasul de Corecție.",
      storyAuditHead: "Verificări Browser & Temă",
      storyAuditBtnFix: "Rulează Corecția de Producție ->",
      storyAuditBtnRaw: "Arată Problemele din Runda 1",
      storyAuditR1: "Runda 1 (Rezultat AI Brut)",
      storyAuditR2: "Runda 2 (Corectat)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Viteza și ierarhia vizuală multiplică conversiile reale",
      story2Desc: "Fiecare secundă tăiată din Largest Contentful Paint și fiecare salt de layout eliminat cresc retenția pe mobil. Compară un șablon greu cu o construcție suplă de producție.",
      storyPerfBtnUnopt: "Compară Șablonul Neoptimizat",
      storyPerfBtnOpt: "Aplică Optimizarea de Producție ->",
      storyPerfHead: "Telemetrie de Producție",
      storyPerfSub: "Date Mobile pe 7 Zile",
      kpiLcpSpeed: "Viteză LCP",
      kpiClsShift: "Deplasare CLS",
      kpiConversion: "Conversie",
      dayMon: "Lun", dayTue: "Mar", dayWed: "Mie", dayThu: "Joi", dayFri: "Vin", daySat: "Sâm", daySun: "Dum",

      /* Prompt Fork Comparison */
      promptsTitle: "Același model AI. Un produs complet diferit.",
      promptsSub: "Vocabularul precis de design și instrucțiunile clare pas-cu-pas elimină șabloanele de amatori chiar de la prima generare.",
      forkSharedLabel: "OBIECTIV COMUN",
      forkSharedGoal: "Construiește un site SaaS sau de studio rapid, cu conversie ridicată, care arată inconfundabil pe desktop și mobil 390px, are dark mode impecabil și urcă atât în Google, cât și în căutarea AI.",
      forkBadPill: "Prompt Vag de 1 Linie",
      forkBadQuote: "\"Fă-mi un site modern cool cu animații, dark mode și SEO.\"",
      forkBad1: "Gradient mov-indigo implicit sub text generic centrat",
      forkBad2: "3 casete identice cu pictograme și clișee goale",
      forkBad3: "Flash alb de ecran la navigarea în modul întunecat",
      forkBad4: "Depășire pe mobil 390px + imagini neoptimizate de 4MB",
      forkBad5: "Lipsesc JSON-LD Schema, cardurile OG și anteturile CSP",
      forkWinPill: "Prompt de Producție Pas-cu-Pas",
      forkWinQuote: "\"Pasul 1: tokeni 60-30-10 + boot zero-FOUC în head. Pasul 2: hero atmosferic + tipografie clamp(). Pasul 3: 390px & ținte tactile 44px. Pasul 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & anteturi CSP.\"",
      forkWin1: "Ierarhie de suprafețe la nivel de galerie (mineral sau obsidian)",
      forkWin2: "Încadrare concentrică, granulație fină de film, feedback tactil 60fps",
      forkWin3: "Temă Zero-FOUC + persistență în cache Înapoi/Înainte",
      forkWin4: "LCP 1.1s, CLS 0.00, contrast WCAG 2.2 AA verificat",
      forkWin5: "SEO/AIO/GEO complet + anteturi de securitate Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Toate (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Design Grafic",
      catWeb: "Web & Mișcare",
      catUiux: "UI / UX & CRO",
      catSeo: "SEO Tehnic",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Producție & Securitate",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografie, kerning, CMYK/RGB/Pantone, bleed pentru tipar, vector vs. raster, granulație film și încadrare optică.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions și Zero-FOUC.",
      descUiux: "Psihologia Gestalt, legile Fitts și Hick, WCAG 2.2 AA, Optimistic UI, Skeleton loaders și formulare cu conversie mare.",
      descSeo: "Igienă Crawl/Index, Search Intent, Topic Clusters, Schema JSON-LD @graph conectată și Core Web Vitals.",
      descAiSearch: "AI Overviews, citări în ChatGPT și Perplexity, acces OAI-SearchBot, consistență Entity, llms.txt și SXO.",
      descAiWork: "Anteturi de securitate CSP & HSTS, caching Brotli/Edge CDN, DNS Vercel/Cloudflare, analiză GDPR și predare client.",

      /* 9 Visual Labs */
      labsTitle: "9 Laboratoare Vizuale Interactive",
      labsSub: "Fiecare diagramă respectă matematic specificațiile reale web și tipografice. Trage sliderele și schimbă presetările pentru a simți meșteșugul în timp real.",
      tab1: "Tipografie & Tipar",
      tab2: "Box Model & Grid",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokeni",
      tab5: "Căutare & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "Curbe de Mișcare",
      tab8: "Ierarhie & CRO",
      tab9: "Generator OKLCH",
      lab1SampleHead: "Măiestrie Tipografică & Ritm",
      lab1SampleBody: "Lungimea optimă a rândului de text (Measure) rămâne între 55 și 75 de caractere (ch), cu line-height 1.55 până la 1.65. Titlurile mari se strâng curat cu letter-spacing între -0.02em și -0.04em.",
      lab1Size: "Mărime Titlu",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Interlinie (line-height)",
      lab1Measure: "Lățime Rând (Measure)",
      lab1Print1: "Păstrează siglele și textul în interiorul zonei sigure verzi.",
      lab1Print2: "Extinde fundalurile până la marginea de tăiere (bleed) de 3mm.",
      lab2Sizing: "box-sizing (compară geometria exactă)",
      lab2Width: "Lățime declarată",
      lab2Padding: "Padding interior",
      lab2Border: "Chenar (Border)",
      lab2Margin: "Margine exterioară (Margin)",
      lab3PreviewTitle: "Echilibru 60-30-10 & Contrast WCAG în Timp Real",
      lab3PreviewDesc: "Textul de corp (16px) necesită contrast >= 4.5:1 (WCAG AA). Rezervă accentul strict pentru CTA-urile principale.",
      lab3Cta: "10% Accent CTA",
      lab3Ratio: "RAPORT CONTRAST",
      lab3Presets: "Presetări Paletă 60-30-10",
      lab3Preset1: "Cobalt Mineral",
      lab3Preset2: "Obsidian Întunecat",
      lab3Preset3: "Botanic",
      lab3Preset4: "Coral de Semnal",
      lab3Ink: "HEX Text / Cerneală",
      lab3Bg: "HEX Fundal",
      lab4Prox: "Proximitate",
      lab4ProxD: "Doar spațierea grupează elementele curat, fără a închide totul în chenare grele.",
      lab4Sim: "Similaritate",
      lab4SimD: "Culoarea și forma potrivite semnalează instantaneu funcția sau starea comună.",
      lab4Clos: "Închidere (Kanizsa)",
      lab4ClosD: "Creierul percepe o formă completă chiar și când nu este trasat un contur.",
      lab4Cont: "Continuitate",
      lab4ContD: "Privirea urmărește natural linii fluide de flux prin layout-uri și grafice.",
      lab4Fig: "Figură / Fundal",
      lab4FigD: "Separarea tonală puternică aduce dialogurile și cardurile principale clar în față.",
      lab4Com: "Regiune Comună",
      lab4ComD: "O nuanță subtilă de fundal grupează elementele mai rapid decât chenarele groase.",
      lab4Tokens: "Cascadă Design Tokens pe 3 Niveluri",
      lab4Fitts: "Legea lui Fitts (Țintă Tactilă)",
      lab5Info: "Interogare Informativă",
      lab5Comm: "Comparație Comercială",
      lab5Trans: "Local / Cumpără Acum",
      lab5SeoH: "Clasare Organică",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Citări LLM",
      lab5CeoH: "UX & Conversie",
      lab5CwvTitle: "Core Web Vitals (Praguri Exacte)",
      lab5Lcp: "LCP (Încărcare)",
      lab5Inp: "INP (Reactivitate)",
      lab5Cls: "CLS (Stabilitate Vizuală)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Folosește Flexbox pentru bare pe o singură axă și rânduri de butoane; folosește CSS Grid pentru layout-uri 2D Bento și arhitectura paginii.",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Coloane",
      lab6Gap: "Spațiu între Elemente (Gap)",
      lab7Linear: "Linear (Robotic: evită în UI)",
      lab7EaseIn: "Ease-In (Pare lent la clic)",
      lab7EaseOut: "Ease-Out (Standard UI clar)",
      lab7Spring: "Revenire Elastică Tactilă",
      lab7Title: "Simte De Ce Ease-Out Câștigă în Orice UI",
      lab7Desc: "Toate cele 4 discuri ajung la final în aceeași milisecundă, însă Ease-Out pare instantaneu deoarece reacționează imediat din cadrul 1.",
      lab7Dur: "Durata Tranziției",
      lab7Btn: "Pornește Cursa (Compară Curbele)",
      lab8BeforeBtn: "Înainte: Dezordine cu Greutate Egală",
      lab8AfterBtn: "După: Ierarhie Von Restorff",
      lab8Sub: "Text și prețuri identice: doar ierarhia vizuală se schimbă.",
      lab8Rec: "Recomandat",
      lab8NoteBefore: "ÎNAINTE: Greutăți egale, chenare concurente, zero punct focal: vizitatorii ezită (Legea lui Hick) și pleacă.",
      lab8NoteAfter: "DUPĂ: Contrast clar de scară, nivel focal Von Restorff, reținere 60-30-10 pe accent și rezultate scanabile.",
      lab9Title: "Generator OKLCH pentru Temă Luminoasă & Întunecată",
      lab9Desc: "Glisează un singur unghi de nuanță (Hue) pentru a genera instantaneu tokeni CSS echilibrați perceptiv pentru hârtie luminoasă, obsidian întunecat și accent vibrant.",
      lab9Hue: "Unghi Nuanță Brand (0-360°)",
      lab9Chroma: "Intensitate Accent (Chroma)",
      lab9Copy: "Copiază Tokenii CSS Light & Dark",
      lab9Copied: "Tokenii CSS au fost copiați!",

      /* Launch Gate */
      gateTitle: "Production Launch Gate Interactiv",
      gateSub: "Bifează fiecare criteriu tehnic pe care site-ul tău îl respectă deja. Apoi copiază un prompt AI pas-cu-pas generat automat care rezolvă DOAR golurile rămase.",
      gateScoreLabel: "SCOR DE LANSARE",
      gateCopyFix: "Copiază Promptul de Corecție AI pentru Criteriile Nebifate",
      gateReset: "Resetează Lista",
      gateReadyAll: "16/16 Gata de Lansare!",
      gateCopiedPrefix: "Promptul de Corecție a fost copiat!",
      gateRemainingTpl: "{done}/{total} Trecute — mai sunt {left}",
      gateTrackVisual: "Vizual & Temă",
      gateTrackSpeed: "Viteză & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Securitate & Lansare",

      /* Prompts Studio */
      bpTitle: "30 de Prompturi Gata de Producție pentru Site-uri",
      bpSub: "Prompturi clare în 5 pași, concepute pentru site-uri memorabile, Next.js + Tailwind v4, GSAP + Lenis gratuit, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO și anteturi de securitate.",
      bpViewAll: "Deschide Prompt Studio (Toate 30 + Personalizare Live)",
      promptsPageTitle: "30 de Prompturi AI pentru Site-uri de Producție",
      promptsPageLead: "Completează o singură dată detaliile proiectului mai jos și toate cele 30 de planuri pas-cu-pas se actualizează live. Acoperă construcții memorabile, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO și Playwright CI.",
      promptsSearchPh: "Caută pași: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nume",
      varNicheLabel: "[NICHE] Industrie",
      varAudienceLabel: "[AUDIENCE] Cumpărători",
      varMoodLabel: "[MOOD] Ton Vizual",
      varProjectPh: "ex. Atelier Solis",
      varNichePh: "ex. studio de arhitectură boutique",
      varAudiencePh: "ex. proprietari & fondatori",
      varMoodPh: "ex. hârtie minerală arhitecturală + cobalt",
      pCatAll: "Toate (30)",
      pCatBuild: "01. Construcție Memorabilă",
      pCatCraft: "02. Interactiv & Mișcare",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Viteză & Vitals",
      pCatUx: "05. Mobil & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Producție & Lansare",
      promptLangNote: "Prompt în Engleză (Optimizat pentru AI)",
      copyBtn: "Copiază Promptul",
      copiedBtn: "Copiat!",
      emptyPrompts: "Niciun prompt nu s-a potrivit pentru",

      /* Gallery */
      gal1Title: "Design Grafic & Sisteme de Culoare",
      gal1Sub: "CMYK, Pantone, Bleed, Ierarhie Optică",
      gal2Title: "Sisteme UI & Măiestrie Interactivă",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Spațiu, Grile & Viteză",
      gal3Sub: "Subgrid, Mișcare 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Matricea Căutării Moderne: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Diferențele exacte între disciplinele de căutare și conversie și ce optimizezi pe site-urile de producție.",
      thAcronym: "Acronim",
      thFullName: "Denumire Completă",
      thSurface: "Suprafață",
      thOptimize: "Ce Optimizezi",
      thKpi: "KPI Principal",
      mxSeoOpt: "Igienă Crawl/Index, Core Web Vitals, ierarhie On-Page, Schema JSON-LD, Topic Clusters și backlinkuri.",
      mxSeoKpi: "Clasamente, Clicuri, CTR",
      mxAioOpt: "Rezumate Answer-First de 40-60 cuvinte imediat sub titluri H2, liste HTML curate și dovezi E-E-A-T.",
      mxAioKpi: "Citări în AI Overview",
      mxGeoOpt: "Metrici verificabile, tabele HTML de comparație, Entity Schema (sameAs), boți AI de regăsire și /llms.txt.",
      mxGeoKpi: "Cotă de Citare LLM",
      mxCeoOpt: "Publicare sistematică de expertiză (Pillar + Cluster + instrumente interactive) pentru SEO și GEO.",
      mxCeoKpi: "Autoritate Tematică",
      mxSxoOpt: "Încărcare sub 1.8s, UI mobil clar, formulare fără fricțiune și ierarhie vizuală limpede.",
      mxSxoKpi: "Rata de Conversie (%)",

      /* Encyclopedia */
      glossaryTitle: "Enciclopedie Completă: 660 de Termeni de Măiestrie & Stack",
      glossarySub: "Caută printre 660 de concepte reale din design grafic, Next.js App Router, GSAP, Tailwind v4, Three.js, sisteme Big-Tech, Supabase RLS, Stripe și SEO/AIO/GEO.",
      searchPlaceholder: "Caută 660 de termeni: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "STĂPÂNIȚI",
      loadMore: "Încarcă Mai Mulți Termeni",
      showAll: "Arată Toți 660",
      practiceTag: "ÎN PRACTICĂ / AI:",
      emptyTerms: "Nu s-au găsit termeni pentru",

      /* FAQs */
      faqTitle: "Întrebări frecvente",
      faq1Q: "Trebuie să știu să scriu cod pentru a folosi Plinta?",
      faq1A: "Nu. Fiecare termen, laborator vizual și prompt în 5 pași este scris pentru designeri moderni care ghidează instrumente AI (Antigravity, Claude, Cursor, Lovable, Bolt) pentru a livra site-uri de producție fără programare manuală.",
      faq2Q: "Este Plinta 100% gratuit și open source?",
      faq2A: "Da. Este publicat sub licența MIT, fără abonamente, fără conturi obligatorii și fără chei API. Tot ce se predă în cursuri scumpe de design este documentat deschis aici.",
      faq3Q: "De ce rămân prompturile AI în limba engleză?",
      faq3A: "Chiar și când navighezi în oricare dintre cele 14 limbi, păstrarea șabloanelor de prompt în engleză precisă asigură că modelele AI respectă specificațiile CSS, WCAG, SEO și de securitate la acuratețe maximă.",
      faq4Q: "Cum folosesc personalizatorul din Prompt Studio?",
      faq4A: "Deschide pagina Prompturi AI, completează o singură dată Numele Proiectului, Nișa, Publicul Țintă și Tonul Vizual, iar toate cele 30 de planuri se actualizează live pentru copiere cu 1 clic.",
      faq5Q: "Îmi salvează Launch Gate progresul?",
      faq5A: "Da. Lista de verificare, termenii stăpâniți, sarcinile din plan, tema aleasă și limba rămân salvate local în browser prin localStorage, fără nicio urmărire.",
      faq6Q: "Pot folosi aceste prompturi cu React, Next.js sau HTML simplu?",
      faq6A: "Da. Fiecare pas vizează inginerie web universală: tokeni, încadrare concentrică, Core Web Vitals, accesibilitate, Schema conectată și anteturi de securitate HTTP pe orice stack.",

      /* Resources & Footer */
      resourcesTitle: "36 de Documentații Oficiale, Sisteme de Design & Standarde Deschise",
      resourcesSub: "Documentație primară de la Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare și W3C.",
      supportTitle: "Construiește și lansează site-uri mai bune gratuit",
      supportDesc: "Educație vizuală open-source pentru web designeri AI moderni. Explorează toate cele 30 de prompturi de producție, urmărește planul în 7 faze sau oferă o stea pe GitHub.",
      btnGithubRepo: "Depozit GitHub",
      footerResources: "Resurse",
      footerProject: "Proiect",
      footerFaq: "Întrebări Frecvente",
      footerTag: "Referință Vizuală Deschisă în 14 Limbi pentru Web Designeri AI Moderni",
      footerLegal: "Licență MIT · Zero Urmărire · Zero Paywall",

      /* Roadmap & 404 */
      roadmapTitle: "Program de Măiestrie în 7 Faze Pas-cu-Pas",
      roadmapLead: "Urmează secvența exactă de învățare concepută pentru designerii AI moderni care livrează proiecte complete de producție fără cod scris manual.",
      progressPlan: "PROGRESUL PROGRAMEI",
      errTitle: "HTTP 404: Pagină în Afara Grilei",
      errDesc: "Această adresă URL nu există. O arhitectură curată de producție returnează un status 404 real, cu paritate instantanee de temă și căi clare înapoi în site.",
      errBack: "Înapoi la Plinta",

      nonBgNotice: "Interfața, cele 9 laboratoare, Launch Gate, întrebările frecvente, titlurile/explicațiile prompturilor și rezumatul planului de studiu sunt traduse nativ în română, în timp ce șabloanele tehnice de prompturi și definițiile detaliate ale celor 660 de termeni rămân în engleza tehnică internațională.",

      auditBefore: [
        { k: "theme-fouc", d: "Flash alb la schimbarea paginii în modul întunecat", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Bară de derulare orizontală (+28px) la lățime 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Imaginea Hero folosește loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contrastul textului secundar este 3.2:1 (necesită 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Lipsește configurarea anteturilor de securitate CSP sau HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Script de pornire în head + sincronizare bfcache active", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zero depășiri pe 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + preîncărcare WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Tot textul și suprafețele întunecate >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff pregătite", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Script Zero-FOUC Dark/Light în <head> + sincronizare bfcache pageshow",
        g2: "Tokeni de culoare disciplinați 60-30-10 & raze concentrice de chenar",
        g3: "Zero depășire orizontală la 390px și 320px + ținte tactile 44px",
        g4: "Contrast WCAG 2.2 AA (>= 4.5:1) & inele vizibile :focus-visible",
        g5: "Imaginea Hero LCP are fetchpriority='high' (niciodată lazy-load)",
        g6: "Atribute width/height explicite pe toate imaginile & fonturi de rezervă calibrate metric (CLS 0)",
        g7: "Tranziții strict GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Fonturi WOFF2 subsetate găzduite local + scripturi JS amânate (defer)",
        g9: "Tag <title> unic, <meta description>, canonical & Open Graph 1200x630",
        g10: "Schemă JSON-LD @graph conectată (Organization + WebSite + FAQ)",
        g11: "Rezumate H2 Answer-First 40-60 cuvinte + tabele HTML de comparație semantice",
        g12: "robots.txt (boți de căutare AI configurați), sitemap.xml & /llms.txt",
        g13: "Anteturi de Securitate HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Pagină 404 personalizată + formular de contact testat cu honeypot anti-spam",
        g15: "Zero chei API/fișiere .env expuse & .gitignore curat",
        g16: "SSL HTTPS verificat, analiză axată pe confidențialitate & trimitere în Search Console"
      },

      prompts: {
        p01: {
          title: "Construcție Site Emblematic Pas-cu-Pas (Calibru de Premii)",
          why: "Un plan clar în 5 pași care ghidează orice agent AI de la un folder gol la un site coerent, de nivelul unei galerii, fără clișee de șabloane."
        },
        p02: {
          title: "Secțiune Hero Atmosferică cu Previzualizare Live Încadrată",
          why: "Proiectează un prim ecran de neuitat combinând un gradient texturat la orizont, tipografie monumentală, navigare flotantă și un cadru interactiv."
        },
        p03: {
          title: "Arhitectură Temă Luminoasă & Întunecată Fără Erori (Zero-FOUC)",
          why: "Elimină definitiv clipirea temei la navigarea între pagini, în cache-ul Înapoi/Înainte (bfcache) și în diagramele SVG nepotrivite."
        },
        p04: {
          title: "Footer Monumental Semnătură cu Strălucire Atmosferică",
          why: "Transformă partea de jos a site-ului într-o bandă editorială iconică de încheiere, cu navigare clară, îndemn la conversie și logotip pe toată lățimea."
        },
        p05: {
          title: "Secțiuni Narative Card-în-Card Alternante cu Elemente Interactive",
          why: "Înlocuiește blocurile plictisitoare de text cu carduri 50/50 alternante ce găzduiesc mini-UI-uri interactive, comutatoare live și încadrare concentrică."
        },
        p06: {
          title: "Micro-Interacțiuni Tactile 60fps & Coregrafie Scroll pe GPU",
          why: "Adaugă reactivitate de nivel hardware butoanelor, taburilor, ferestrelor și animațiilor la scroll strict pe straturi GPU, cu siguranță reduced-motion."
        },
        p07: {
          title: "Modul Interactiv de Comparație Înainte vs. După",
          why: "Construiește un bloc vizual clar de comparație (ramificat dintr-un prompt spre rezultat Amator vs. Finisat) care convinge cumpărătorii instantaneu."
        },
        p08: {
          title: "Componentă Interactivă Live Playground / Micro-Unealtă",
          why: "Creează un widget interactiv fără înregistrare, cu răspuns instantaneu (calculator, configurator sau vizualizator), ce crește dramatic implicarea și backlinkurile."
        },
        p09: {
          title: "Optimizare Completă Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Optimizează sistematic viteza de încărcare, interactivitatea și stabilitatea layout-ului pentru scoruri 95-100 în Lighthouse Mobile."
        },
        p10: {
          title: "Pipeline de Tipografie WOFF2 Găzduită Local & Scară Fluidă",
          why: "Configurează tipografie fluidă clară cu fonturi WOFF2 subsetate local, fallback-uri calibrate metric și ritm de lectură fără efort."
        },
        p11: {
          title: "Pipeline Media Responsiv (AVIF/WebP, srcset, Postere Video)",
          why: "Elimină încărcăturile media uriașe de câțiva megabytes prin livrare AVIF/WebP, lățimi srcset responsive și postere video ușoare."
        },
        p12: {
          title: "Dietă de Cod de Producție & Eliminarea Dependențelor Inutile",
          why: "Înlătură CSS-ul nefolosit, pachetele terțe grele și învelișurile DOM redundante pentru un frontend suplu, rapid și ușor de întreținut."
        },
        p13: {
          title: "Refacere de Precizie a Layout-ului Mobil 390px & 320px",
          why: "Garantează că fiecare secțiune, tabel, antet și modal se simte nativ pe smartphone-uri de 390px și 320px fără nicio tăiere orizontală."
        },
        p14: {
          title: "Finisare Completă Accesibilitate WCAG 2.2 AA & Tastatură",
          why: "Întărește contrastul, navigarea din tastatură, stările ARIA, gestionarea focusului și reperele semantice pentru a trece curat WCAG 2.2 AA."
        },
        p15: {
          title: "Texte cu Conversie Mare & Optimizare Funnel Fără Fricțiune (CRO)",
          why: "Elimină expresiile AI vagi, ascute claritatea valorii, optimizează ierarhia CTA și înlătură fricțiunea din formularele de contact și înscriere."
        },
        p16: {
          title: "Stări Limită Complete: Skeletons de Încărcare, Gol, Eroare & 404",
          why: "Finisează fiecare stare reală—skeletons, căutări fără rezultate, erori de formular și o rută 404 personalizată—ca produsul să pară complet."
        },
        p17: {
          title: "Configurare Completă SEO Tehnic, Meta Tag-uri, Open Graph & Sitemap",
          why: "Configurează indexarea tehnică curată, titluri/descrieri unice, canonice, carduri sociale 1200x630, robots.txt și sitemap-uri XML."
        },
        p18: {
          title: "Arhitectură JSON-LD Schema Conectată (@graph) pe Entități",
          why: "Construiește un grafic Schema.org JSON-LD @graph curat și interconectat care leagă entitatea brandului, site-ul, serviciile și FAQ fără erori."
        },
        p19: {
          title: "Arhitectură GEO & AIO pentru Citări în Căutarea AI",
          why: "Structurează titlurile, rezumatele Answer-First, tabelele de comparație semantice, permisiunile crawlerilor și /llms.txt pentru citări AI precise."
        },
        p20: {
          title: "Sistem Multilingv (i18n) Curat cu Comutare Instantanee",
          why: "Conectează un dicționar UI curat cu selector de steaguri, preferință de limbă salvată, actualizări DOM instantanee și zero resturi netraduse."
        },
        p21: {
          title: "Anteturi de Securitate & Reguli Caching de Producție (Vercel / Cloudflare)",
          why: "Generează anteturi HTTP de securitate gata de utilizare și reguli de caching imuabile la margine pentru Vercel, Cloudflare Pages sau Netlify."
        },
        p22: {
          title: "Formular de Contact & Lead-uri de Producție (Validare, Anti-Spam, Livrare)",
          why: "Conectează un formular cu validare accesibilă, protecție honeypot anti-spam, trimitere serverless de email și feedback clar pentru utilizator."
        },
        p23: {
          title: "Audit Necruțător Pre-Lansare & Pas Instantaneu de Corecție",
          why: "Obligă AI-ul să renunțe la complimente, să inspecteze fiecare fișier pentru defecte reale, să le ordoneze și să le repare într-un singur pas curat."
        },
        p24: {
          title: "Lansare Live, DNS Domeniu Propriu, Analiză & Predare către Client",
          why: "Creează un ghid complet de lansare de la Git -> Vercel/Cloudflare, configurare DNS/SSL, analiză orientată spre confidențialitate și documentație de predare."
        },
        p25: {
          title: "Arhitectură de Producție Next.js App Router + Tailwind CSS v4",
          why: "Urmează arhitectura oficială Next.js 15/16 și Tailwind v4: RSC implicit, componente client minime, next/font, next/image, Metadata API și carduri next/og."
        },
        p26: {
          title: "Suită GSAP Gratuită (ScrollTrigger + SplitText + Flip) & Lenis",
          why: "Coregrafiază animații de nivel agenție sincronizate cu Lenis, impunând gsap.context(), matchMedia() și siguranța pentru mișcare redusă."
        },
        p27: {
          title: "Hero 3D Three.js / React Three Fiber (Draco, KTX2 & Zero Scurgeri VRAM)",
          why: "Livrează un hero 3D interactiv ușor și fluid cu compresie Draco + KTX2, dpr limitat, randare la cerere, eliberare GPU completă și fallback WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + Webhook-uri Stripe Idempotente & Resend",
          why: "Securizează autentificarea SaaS, Postgres Row Level Security, webhook-urile de facturare Stripe verificate și emailurile tranzacționale autentificate."
        },
        p29: {
          title: "Finisare la Standard Big-Tech & Senior (C.R.A.P., Grid 8px & Cazuri Limită)",
          why: "Aplică standardele de măiestrie de la Apple HIG, Stripe și Linear: spațiere strictă 4/8px, C.R.A.P., umbre stratificate și testare extremă a cazurilor limită."
        },
        p30: {
          title: "Playwright E2E, Regresie Vizuală & Pipeline GitHub Actions CI/CD",
          why: "Configurează teste Playwright automate, capturi de regresie vizuală pe mai multe rezoluții și o poartă de calitate GitHub Actions înainte de producție."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Săptămânile 1 până la 2",
          title: "Bazele Măiestriei Vizuale & Designului Grafic",
          summary: "Înainte să urmărești trucuri software sau tendințe vizuale, stăpânește cei cinci piloni permanenți: tipografia, ierarhia, sistemele de grile, culoarea și spațiul negativ. Aceștia guvernează deopotrivă afișe, identități, aplicații mobile și site-uri."
        },
        "phase-2": {
          weeks: "Săptămânile 3 până la 4",
          title: "Măiestrie UI, Auto Layout, Componente & Design Systems",
          summary: "Treci de la imagini statice la ingineria sistematică a interfețelor. Stăpânește grila spațială de 8px, tokenii de design, stările interactive ale componentelor și verificarea contrastului WCAG."
        },
        "phase-3": {
          weeks: "Săptămânile 5 până la 6",
          title: "Psihologia UX, Arhitectura Informației & Testarea Uzabilității",
          summary: "Aceasta separă decoratorii vizuali de designerii de produs valoroși. Învață psihologia deciziei umane, fluxurile fără fricțiune, auditurile euristice și testarea reală a uzabilității."
        },
        "phase-4": {
          weeks: "Săptămânile 7 până la 8",
          title: "Arhitectură Web, Fluență HTML/CSS, Mișcare & Performanță",
          summary: "Chiar dacă te specializezi în design, stăpânirea HTML-ului semantic, a modelului CSS Box, Grid/Flexbox, tipografiei fluide clamp() și Core Web Vitals îți multiplică valoarea."
        },
        "phase-5": {
          weeks: "Săptămânile 9 până la 10",
          title: "Stăpânire Completă SEO: Tehnic, On-Page & Off-Page",
          summary: "Înțelege cum motoarele de căutare parcurg, randează, indexează și clasează paginile. Un site superb fără vizibilitate organică este un panou publicitar în deșert."
        },
        "phase-6": {
          weeks: "Săptămânile 11 până la 12",
          title: "AIO, GEO, CEO / SXO & Flux de Lucru Senior cu Clienții",
          summary: "Unește toate abilitățile în cea mai căutată competență de astăzi: construirea de site-uri și motoare de conținut care urcă în Google, obțin citări în ChatGPT/Perplexity/Gemini și transformă vizitatorii în venituri."
        },
        "phase-7": {
          weeks: "Săptămânile 13 până la 14",
          title: "Web Designer AI Modern (Fără Cod): De la Brief la Lansarea Live",
          summary: "Tot ce ai nevoie pentru a livra singur site-uri complete la nivel de agenție cu agenți AI, fără cod scris manual: specificații DESIGN.md, fluxuri MCP, Git, Vercel/Cloudflare, DNS, formulare, analiză GDPR și predare către client."
        }
      }
    },

    uk: {
      /* Navigation & Common */
      skipLink: "Перейти до вмісту",
      navAtlas: "Plinta",
      navGodMode: "Гід God-Mode",
      navTools: "Інструменти (47)",
      navArticles: "Статті",
      navHistory: "Історія",
      catArtSketch: "Мистецтво та Ескізи",
      catArch: "Архітектура та Історія",
      catBackend: "Бекенд і Системи",
      catDevops: "Безпека, Git і DevOps",
      catAiEng: "AI Інженерія та Senior",
      eli5Tag: "УЯВИ ЦЕ ЯК:",
      lvlLabel: "РІВЕНЬ:",
      lvlAll: "Усі рівні",
      lvlNewbie: "Новачок",
      lvlJunior: "Джуніор",
      lvlSenior: "Сіньйор",
      navLabs: "Лабораторії",
      navAiPrompts: "AI-промпти",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Словник (660)",
      navRoadmap: "Дорожня карта",
      themeTitle: "Перемкнути темну / світлу тему",
      chooseLangLabel: "Обрати мову",
      menuLabel: "Меню",

      /* Hero */
      heroBadgeNew: "НОВЕ",
      heroPill: "30 покрокових промптів для продакшн-сайтів ->",
      heroTitle: "Візуальний атлас майстерності для AI веб-дизайнерів",
      heroLead: "Опануйте 660 реальних термінів із графічного дизайну, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, безпеки Supabase/Stripe та SEO/AIO/GEO без ручного написання коду.",
      heroCopyPill: "$ Скопіювати 1-рядкову продакшн-специфікацію",
      ctaLabs: "Відкрити 9 лабораторій",
      ctaPrompts: "30 продакшн-промптів",
      ctaRoadmap: "Покроковий план",
      ctaGlossary: "Назад до словника (660)",
      copiedShort: "Скопійовано!",

      /* Hero Showcase */
      scTabTokens: "Токени 60-30-10",
      scTabChecks: "Самоперевірка",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "ГОТОВО ДО ПРОДАКШНУ",
      scTokTitle: "Мінеральний папір + концентрична глибина",
      scTokDesc: "Дисципліноване співвідношення 60% спокійного полотна, 30% піднятих карток і 10% яскравого кобальтового акценту надає сайтам впевненості у світлій та темній темах.",
      sw60: "60% Фон",
      sw30: "30% Поверхня",
      sw10: "10%",
      scKpiContrast: "Контраст",
      scKpiRadii: "Радіуси",
      scKpiConcentric: "Концентричні",
      scKpiTheme: "Тема",
      scKpiZeroFouc: "Нуль FOUC",
      scChkTitle: "Перевіряйте кожен екран перед релізом",
      scChkDesc: "Якісне керування AI не закінчується на десктопі 1440px. Перевіряйте планшет 768px, смартфон 390px, розмір сенсорних кнопок, рамки фокусу та збереження теми під час навігації Назад/Вперед.",
      scChk1Desc: "0px горизонтального скролу в усіх секціях",
      scChk2Desc: "Усі кнопки та посилання >= 44x44px",
      scChk3Desc: "Жодного блимання при оновленні чи кнопці Назад",
      scVitTitle: "Швидкість до 2 секунд і нульовий стрибок макета",
      scVitDesc: "Попередньо завантажуйте критичні WOFF2-підмножини, задавайте fetchpriority=\"high\" для LCP-медіа, фіксуйте width/height зображень і анімуйте лише GPU-властивості.",
      scVitClsNote: "Нуль зсуву",
      scGeoTitle: "Топ у Google та цитування в AI-пошуку",
      scGeoDesc: "Поєднуйте Answer-First резюме на 40-60 слів під описовими H2 із семантичними таблицями порівняння, пов’язаними сутностями JSON-LD @graph, правилами для AI-ботів і /llms.txt.",
      scGeoSchema: "Схема",
      scGeoConnected: "Зв’язана",
      scGeoBots: "GEO-боти",
      scGeoOpen: "Відкриті",
      scGeoIndex: "Індекс",
      scGeoAiReady: "Готово для AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Правило читабельного тексту",
      cheat1Rule: "Мінімум 16px шрифт, міжрядковий інтервал 1.55-1.65, до 65 символів у рядку.",
      cheat2Label: "Поріг контрасту WCAG",
      cheat2Rule: "Звичайний текст >= 4.5:1 контрасту; великі заголовки та іконки >= 3:1.",
      cheat3Label: "Мобільна ціль за Фіттсом",
      cheat3Rule: "Кожна сенсорна кнопка, чип і пункт меню має висоту >= 44px на смартфоні.",
      cheat4Label: "GPU-анімація Ease-Out",
      cheat4Rule: "Анімуйте лише transform та opacity з ease-out; забороніть зсуви макета.",
      cheat5Label: "Стандарт продакшн-швидкості",
      cheat5Rule: "Швидкий Hero (LCP), нуль зсуву (CLS 0), миттєвий відгук кліку (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Побачте прірву між шаблонним AI та продакшн-майстерністю",
      storiesSub: "Натискайте інтерактивні перемикачі всередині кожної картки, щоб побачити, як інженерна дисципліна змінює візуал, швидкість і конверсію.",
      story1Title: "Виявляйте приховані візуальні та темні баги до користувачів",
      story1Desc: "Сирі AI-генерації часто залишають білі спалахи при переходах, переповнення на 390px, повільні hero-зображення та слабкий контраст. Перемикайтеся між Раундом 1 та фінальним виправленням.",
      storyAuditHead: "Перевірки браузера й теми",
      storyAuditBtnFix: "Запустити продакшн-фікс ->",
      storyAuditBtnRaw: "Показати проблеми Раунду 1",
      storyAuditR1: "Раунд 1 (Сирий результат AI)",
      storyAuditR2: "Раунд 2 (Виправлено)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Швидкість і візуальна ієрархія примножують конверсію",
      story2Desc: "Кожна заощаджена секунда Largest Contentful Paint і кожен усунений стрибок макета підвищують утримання на мобільних. Порівняйте важкий шаблон із легкою продакшн-збіркою.",
      storyPerfBtnUnopt: "Порівняти неоптимізований шаблон",
      storyPerfBtnOpt: "Застосувати продакшн-оптимізацію ->",
      storyPerfHead: "Продакшн-телеметрія",
      storyPerfSub: "Мобільні дані за 7 днів",
      kpiLcpSpeed: "Швидкість LCP",
      kpiClsShift: "Зсув CLS",
      kpiConversion: "Конверсія",
      dayMon: "Пн", dayTue: "Вт", dayWed: "Ср", dayThu: "Чт", dayFri: "Пт", daySat: "Сб", daySun: "Нд",

      /* Prompt Fork Comparison */
      promptsTitle: "Та сама AI-модель. Зовсім інший продукт.",
      promptsSub: "Точна професійна термінологія та чіткі покрокові інструкції прибирають аматорські шаблони вже з першої генерації.",
      forkSharedLabel: "СПІЛЬНА МЕТА",
      forkSharedGoal: "Створити швидкий висококонверсійний SaaS- або студійний сайт, який бездоганно виглядає на десктопі та смартфоні 390px, підтримує ідеальну темну тему й ранжується в Google та AI-пошуку.",
      forkBadPill: "Нечіткий 1-рядковий промпт",
      forkBadQuote: "\"Зроби мені крутий сучасний сайт з анімаціями, темною темою і SEO.\"",
      forkBad1: "Стандартний фіолетовий градієнт під центрованим шаблонним текстом",
      forkBad2: "3 однакові блоки з іконками та порожніми кліше",
      forkBad3: "Білий спалах екрана при навігації в темному режимі",
      forkBad4: "Горизонтальний скрол на 390px + важкі 4MB зображення",
      forkBad5: "Відсутні JSON-LD Schema, OG-картки та CSP-заголовки",
      forkWinPill: "Покроковий продакшн-промпт",
      forkWinQuote: "\"Крок 1: 60-30-10 токени + zero-FOUC head boot. Крок 2: атмосферний hero + clamp(). Крок 3: 390px і кнопки 44px. Крок 4: LCP < 1.8s, WCAG AA, JSON-LD @graph і CSP-заголовки.\"",
      forkWin1: "Ієрархія поверхонь рівня галереї (мінеральний папір або обсидіан)",
      forkWin2: "Концентричне обрамлення, тонке зерно плівки, тактильний відгук 60fps",
      forkWin3: "Zero-FOUC тема + синхронізація кешу Назад/Вперед",
      forkWin4: "1.1s LCP, 0.00 CLS, перевірений контраст WCAG 2.2 AA",
      forkWin5: "Повне SEO/AIO/GEO + заголовки безпеки Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Усі (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Графічний дизайн",
      catWeb: "Веб та анімація",
      catUiux: "UI / UX та CRO",
      catSeo: "Технічне SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Продакшн та безпека",
      catIcm: "Workspace / ICM",
      descGraphic: "Типографіка, кернінг, CMYK/RGB/Pantone, вильоти під друк (bleed), вектор і растр, зерно плівки та оптичне кадрування.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions та Zero-FOUC.",
      descUiux: "Гештальт-психологія, закони Фіттса й Хіка, WCAG 2.2 AA, Optimistic UI, Skeleton-завантажувачі та конверсійні форми.",
      descSeo: "Гігієна сканування/індексації, Search Intent, тематичні кластери, зв’язана Schema JSON-LD @graph та Core Web Vitals.",
      descAiSearch: "AI Overviews, цитування в ChatGPT та Perplexity, доступ OAI-SearchBot, узгодженість сутностей, llms.txt та SXO.",
      descAiWork: "Заголовки безпеки CSP та HSTS, кешування Brotli/Edge CDN, DNS Vercel/Cloudflare, GDPR-аналітика та передача клієнту.",

      /* 9 Visual Labs */
      labsTitle: "9 інтерактивних візуальних лабораторій",
      labsSub: "Кожна діаграма математично точна до реальних стандартів вебу й друку. Рухайте повзунки та перемикайте пресети, щоб відчути майстерність наживо.",
      tab1: "Типографіка і друк",
      tab2: "Box Model і сітка",
      tab3: "60-30-10 і WCAG",
      tab4: "Гештальт і токени",
      tab5: "Пошук і CWV",
      tab6: "Flexbox проти Grid",
      tab7: "Криві руху",
      tab8: "Ієрархія і CRO",
      tab9: "Генератор OKLCH",
      lab1SampleHead: "Типографічна майстерність і ритм",
      lab1SampleBody: "Оптимальна довжина рядка (Measure) тримається між 55 і 75 символами (ch) з інтерліньяжем 1.55–1.65. Великі заголовки охайно ущільнюються трекінгом від -0.02em до -0.04em.",
      lab1Size: "Розмір заголовка",
      lab1Tracking: "Трекінг (letter-spacing)",
      lab1Leading: "Інтерліньяж (line-height)",
      lab1Measure: "Ширина рядка (Measure)",
      lab1Print1: "Тримайте логотипи й текст усередині зеленої безпечної зони.",
      lab1Print2: "Розширюйте фон аж до зовнішнього вильоту (bleed) 3mm.",
      lab2Sizing: "box-sizing (порівняння точної геометрії)",
      lab2Width: "Задана ширина",
      lab2Padding: "Внутрішній відступ (Padding)",
      lab2Border: "Рамка (Border)",
      lab2Margin: "Зовнішній відступ (Margin)",
      lab3PreviewTitle: "Баланс 60-30-10 і живий контраст WCAG",
      lab3PreviewDesc: "Основний текст (16px) вимагає контрасту >= 4.5:1 (WCAG AA). Залишайте акцент лише для головних CTA.",
      lab3Cta: "10% Акцентний CTA",
      lab3Ratio: "КОЕФІЦІЄНТ КОНТРАСТУ",
      lab3Presets: "Готові палітри 60-30-10",
      lab3Preset1: "Мінеральний кобальт",
      lab3Preset2: "Темний обсидіан",
      lab3Preset3: "Ботанічна",
      lab3Preset4: "Сигнальний корал",
      lab3Ink: "Колір тексту HEX",
      lab3Bg: "Колір фону HEX",
      lab4Prox: "Близькість",
      lab4ProxD: "Самий лише відступ чисто групує елементи без обгортання всього у важкі рамки.",
      lab4Sim: "Подібність",
      lab4SimD: "Спільні колір і форма миттєво сигналізують про спільну функцію або статус.",
      lab4Clos: "Замкненість (Каніжа)",
      lab4ClosD: "Мозок сприймає цілісну фігуру, навіть якщо контур не промальовано повністю.",
      lab4Cont: "Неперервність",
      lab4ContD: "Погляд природно слідує за плавними лініями потоку через макети й графіки.",
      lab4Fig: "Фігура / Фон",
      lab4FigD: "Сильний тональний поділ виразно висуває діалоги й головні картки наперед.",
      lab4Com: "Спільна область",
      lab4ComD: "Легкий відтінок фону групує елементи швидше, ніж товсті рамки.",
      lab4Tokens: "3-рівневий каскад Design Tokens",
      lab4Fitts: "Закон Фіттса (сенсорна ціль)",
      lab5Info: "Інформаційний запит",
      lab5Comm: "Комерційне порівняння",
      lab5Trans: "Локально / Купити зараз",
      lab5SeoH: "Органічне ранжування",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Цитування LLM",
      lab5CeoH: "UX і конверсія",
      lab5CwvTitle: "Core Web Vitals (Точні пороги)",
      lab5Lcp: "LCP (Завантаження)",
      lab5Inp: "INP (Чуйність)",
      lab5Cls: "CLS (Візуальна стабільність)",
      lab6Title: "1D Flexbox проти 2D CSS Grid",
      lab6Desc: "Використовуйте Flexbox для одновісних панелей і рядків кнопок; CSS Grid — для 2D Bento-сіток та архітектури сторінки.",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 колонки",
      lab6Gap: "Проміжок контейнера (Gap)",
      lab7Linear: "Лінійна (роботизована: уникайте в UI)",
      lab7EaseIn: "Ease-In (відчувається мляво при кліку)",
      lab7EaseOut: "Ease-Out (чіткий стандарт UI)",
      lab7Spring: "Тактильна пружина з перельотом",
      lab7Title: "Відчуйте, чому Ease-Out перемагає в кожному UI",
      lab7Desc: "Усі 4 шайби фінішують в одну й ту саму мілісекунду, проте Ease-Out здається миттєвою, бо реагує вже на 1-му кадрі.",
      lab7Dur: "Тривалість переходу",
      lab7Btn: "Запустити забіг (порівняти криві)",
      lab8BeforeBtn: "До: Рівноважний безлад",
      lab8AfterBtn: "Після: Ієрархія фон Ресторфф",
      lab8Sub: "Ідентичні текст і ціни: змінюється лише візуальна ієрархія.",
      lab8Rec: "Рекомендовано",
      lab8NoteBefore: "ДО: Рівна вага, конкуруючі рамки, нуль фокусу — відвідувач завмирає (закон Хіка) і йде.",
      lab8NoteAfter: "ПІСЛЯ: Чіткий контраст масштабу, фокусний тариф фон Ресторфф, стриманий акцент 60-30-10 і легке сканування.",
      lab9Title: "OKLCH-генератор світлих і темних токенів",
      lab9Desc: "Змістіть один кут відтінку (Hue), щоб миттєво згенерувати перцептивно збалансовані CSS-токени для світлого паперу, темного обсидіану та яскравого акценту.",
      lab9Hue: "Кут відтінку бренду (0-360°)",
      lab9Chroma: "Насиченість акценту (Chroma)",
      lab9Copy: "Скопіювати CSS-токени Light & Dark",
      lab9Copied: "CSS-токени скопійовано!",

      /* Launch Gate */
      gateTitle: "Інтерактивний Production Launch Gate",
      gateSub: "Позначте кожен інженерний критерій, який ваш сайт уже проходить. Потім скопіюйте автоматично згенерований покроковий AI-промпт, що виправляє ЛИШЕ прогалини, які залишилися.",
      gateScoreLabel: "ОЦІНКА ГОТОВНОСТІ",
      gateCopyFix: "Скопіювати AI-промпт для невідмічених пунктів",
      gateReset: "Скинути чеклист",
      gateReadyAll: "16/16 Готово до релізу!",
      gateCopiedPrefix: "Промпт виправлення скопійовано!",
      gateRemainingTpl: "{done}/{total} пройдено — залишилося {left}",
      gateTrackVisual: "Візуал і тема",
      gateTrackSpeed: "Швидкість і Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Безпека і запуск",

      /* Prompts Studio */
      bpTitle: "30 продакшн-промптів для створення сайтів",
      bpSub: "Чіткі 5-крокові промпти для вражаючих сайтів, Next.js + Tailwind v4, безкоштовного GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO та заголовків безпеки.",
      bpViewAll: "Відкрити Prompt Studio (Усі 30 + жива підстановка)",
      promptsPageTitle: "30 продакшн AI-промптів для сайтів",
      promptsPageLead: "Заповніть дані свого проєкту один раз нижче, і кожен покроковий план оновиться наживо. Охоплює вражаючі збірки, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO та Playwright CI.",
      promptsSearchPh: "Шукати кроки: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Назва",
      varNicheLabel: "[NICHE] Ніша",
      varAudienceLabel: "[AUDIENCE] Аудиторія",
      varMoodLabel: "[MOOD] Візуальний тон",
      varProjectPh: "напр. Atelier Solis",
      varNichePh: "напр. бутикова архітектурна студія",
      varAudiencePh: "напр. власники будинків і засновники",
      varMoodPh: "напр. архітектурний мінеральний папір + кобальт",
      pCatAll: "Усі (30)",
      pCatBuild: "01. Вражаюча збірка",
      pCatCraft: "02. Інтерактив і рух",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Швидкість і Vitals",
      pCatUx: "05. Мобільні та WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Продакшн і запуск",
      promptLangNote: "Англійський промпт (оптимізовано для AI)",
      copyBtn: "Копіювати промпт",
      copiedBtn: "Скопійовано!",
      emptyPrompts: "Не знайдено промптів за запитом",

      /* Gallery */
      gal1Title: "Графічна майстерність і системи кольору",
      gal1Sub: "CMYK, Pantone, Bleed, оптична ієрархія",
      gal2Title: "UI-системи та інтерактивна майстерність",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Простір, сітки та швидкість",
      gal3Sub: "Subgrid, анімація 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Матриця сучасного пошуку: SEO, AIO, GEO, CEO та SXO",
      matrixSub: "Точні відмінності між дисциплінами пошуку й конверсії та що саме потрібно оптимізувати на продакшн-сайтах.",
      thAcronym: "Акронім",
      thFullName: "Повна назва",
      thSurface: "Платформа",
      thOptimize: "Що оптимізувати",
      thKpi: "Ключовий KPI",
      mxSeoOpt: "Гігієна Crawl/Index, Core Web Vitals, On-Page ієрархія, Schema JSON-LD, тематичні кластери та зворотні посилання.",
      mxSeoKpi: "Позиції, кліки, CTR",
      mxAioOpt: "Answer-First резюме на 40–60 слів одразу під H2, чисті HTML-списки та докази E-E-A-T.",
      mxAioKpi: "Цитування в AI Overview",
      mxGeoOpt: "Перевірювані метрики, HTML-таблиці порівняння, Entity Schema (sameAs), AI-краулери та /llms.txt.",
      mxGeoKpi: "Частка згадок у LLM",
      mxCeoOpt: "Системна експертна публікація (Pillar + Cluster + інтерактивні інструменти), що живить SEO і GEO.",
      mxCeoKpi: "Тематичний авторитет",
      mxSxoOpt: "Завантаження до 1.8s, чіткий мобільний UI, легкі форми без тертя та ясна візуальна ієрархія.",
      mxSxoKpi: "Коефіцієнт конверсії (%)",

      /* Encyclopedia */
      glossaryTitle: "Повна енциклопедія: 660 термінів майстерності та стеку",
      glossarySub: "Шукайте серед 660 реальних понять із графічного дизайну, Next.js App Router, GSAP, Tailwind v4, Three.js, систем Big-Tech, Supabase RLS, Stripe та SEO/AIO/GEO.",
      searchPlaceholder: "Пошук серед 660 термінів: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "ЗАСВОЄНО",
      loadMore: "Завантажити ще терміни",
      showAll: "Показати всі 660",
      practiceTag: "НА ПРАКТИЦІ / AI:",
      emptyTerms: "Не знайдено термінів за запитом",

      /* FAQs */
      faqTitle: "Поширені запитання",
      faq1Q: "Чи потрібно вміти програмувати, щоб користуватися Plinta?",
      faq1A: "Ні. Кожен термін, візуальна лабораторія та 5-кроковий промпт створені для сучасних дизайнерів, які керують AI-інструментами (Antigravity, Claude, Cursor, Lovable, Bolt) без ручного кодування.",
      faq2Q: "Чи є Plinta на 100% безкоштовним і відкритим?",
      faq2A: "Так. Проєкт випущено під ліцензією MIT без платних підписок, реєстрацій та API-ключів. Усе, чого навчають на дорогих дизайн-курсах, відкрито задокументовано тут.",
      faq3Q: "Чому самі AI-промпти залишаються англійською мовою?",
      faq3A: "Навіть коли ви переглядаєте інтерфейс будь-якою з 14 мов, збереження шаблонів промптів точною англійською гарантує максимальну точність роботи AI-моделей зі стандартами CSS, WCAG, SEO та безпеки.",
      faq4Q: "Як користуватися конструктором у Prompt Studio?",
      faq4A: "Відкрийте сторінку AI-промптів, один раз заповніть Назву проєкту, Нішу, Цільову аудиторію та Візуальний тон — і всі 30 продакшн-шаблонів оновляться наживо для копіювання в 1 клік.",
      faq5Q: "Чи зберігає Launch Gate мій прогрес?",
      faq5A: "Так. Ваш чеклист, засвоєні терміни, завдання дорожньої карти, вибір теми та мова зберігаються локально в браузері через localStorage без жодного стеження.",
      faq6Q: "Чи підходять ці промпти для React, Next.js або звичайного HTML?",
      faq6A: "Так. Кожен крок фокусується на універсальній веб-інженерії: токенах, концентричній верстці, Core Web Vitals, доступності, зв’язаній Schema та заголовках безпеки HTTP для будь-якого стеку.",

      /* Resources & Footer */
      resourcesTitle: "36 офіційні документації, дизайн-системи та відкриті стандарти",
      resourcesSub: "Першоджерела документації від Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare та W3C.",
      supportTitle: "Створюйте й запускайте кращі сайти безкоштовно",
      supportDesc: "Відкрита візуальна освіта для сучасних AI веб-дизайнерів. Досліджуйте всі 30 продакшн-промптів, проходьте 7-фазну дорожню карту або поставте зірку на GitHub.",
      btnGithubRepo: "Репозиторій GitHub",
      footerResources: "Ресурси",
      footerProject: "Проєкт",
      footerFaq: "Поширені запитання",
      footerTag: "Відкритий 14-мовний візуальний довідник для сучасних AI веб-дизайнерів",
      footerLegal: "Ліцензія MIT · Нуль стеження · Без платних стін",

      /* Roadmap & 404 */
      roadmapTitle: "Покрокова 7-фазна програма майстерності",
      roadmapLead: "Дотримуйтеся точної послідовності навчання, розробленої для сучасних AI-дизайнерів, які запускають повноцінні продакшн-проєкти без ручного програмування.",
      progressPlan: "ПРОГРЕС ПРОГРАМИ",
      errTitle: "HTTP 404: Сторінка поза сіткою",
      errDesc: "Цієї URL-адреси не існує. Чиста продакшн-архітектура повертає чесний статус 404 із миттєвою відповідністю теми та зрозумілим шляхом назад.",
      errBack: "Назад до Plinta",

      nonBgNotice: "Інтерфейс, 9 лабораторій, Launch Gate, поширені запитання, заголовки/пояснення промптів та огляд дорожньої карти перекладено українською мовою, тоді як технічні шаблони AI-промптів і докладні визначення 660 термінів залишаються міжнародною англійською для максимальної точності.",

      auditBefore: [
        { k: "theme-fouc", d: "Білий спалах при переході між сторінками в темній темі", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Горизонтальна смуга прокрутки (+28px) при ширині 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero-зображення використовує loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Контраст другорядного тексту 3.2:1 (потрібно 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Відсутня конфігурація заголовків безпеки CSP або HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Скрипт запуску в head + синхронізація bfcache активні", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Нуль переповнень на 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + попереднє завантаження WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Усі тексти й темні поверхні >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff готові", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Zero-FOUC скрипт теми Dark/Light у <head> + синхронізація bfcache pageshow",
        g2: "Дисципліновані колірні токени 60-30-10 та концентричні радіуси рамки",
        g3: "Нульове горизонтальне переповнення на 390px і 320px + сенсорні зони 44px",
        g4: "Контраст WCAG 2.2 AA (>= 4.5:1) та видимі кільця :focus-visible",
        g5: "Hero LCP-зображення має fetchpriority='high' (ніколи не lazy-load)",
        g6: "Явні width/height на всіх зображеннях і метрично узгоджені fallback-шрифти (CLS 0)",
        g7: "Тільки GPU-переходи (transform/opacity) + prefers-reduced-motion",
        g8: "Локальні підмножини шрифтів WOFF2 + відкладені (defer) JS-скрипти",
        g9: "Унікальний <title>, <meta description>, canonical та Open Graph 1200x630",
        g10: "Зв’язана схема JSON-LD @graph (Organization + WebSite + FAQ)",
        g11: "Answer-First H2-резюме на 40–60 слів + семантичні HTML-таблиці порівняння",
        g12: "robots.txt (налаштовані AI-боти), sitemap.xml та /llms.txt",
        g13: "HTTP-заголовки безпеки (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Брендована сторінка 404 + перевірена контактна форма з honeypot анти-спамом",
        g15: "Нуль відкритих API-ключів/файлів .env та чистий .gitignore",
        g16: "Підтверджений HTTPS SSL, приватна аналітика та подання в Search Console"
      },

      prompts: {
        p01: {
          title: "Покрокова побудова флагманського сайту (рівень нагород)",
          why: "Чіткий 5-кроковий план, що веде будь-якого AI-агента від порожньої папки до цілісного сайту рівня галереї без шаблонного шуму."
        },
        p02: {
          title: "Атмосферна секція Hero з обрамленим живим прев’ю",
          why: "Проєктує незабутній перший екран, поєднуючи текстурований градієнт горизонту, монументальну типографіку, плаваючу навігацію та інтерактивне вікно."
        },
        p03: {
          title: "Безпомилкова архітектура світлої та темної тем (Zero-FOUC)",
          why: "Назавжди усуває блимання теми при переходах між сторінками, у кеші Назад/Вперед (bfcache) та в невідповідних SVG-діаграмах."
        },
        p04: {
          title: "Фірмовий монументальний Footer з атмосферним сяйвом",
          why: "Перетворює низ сайту на виразну фінальну смугу з чіткою навігацією, закликом до дії та логотипом на всю ширину."
        },
        p05: {
          title: "Черговані історії «картка-в-картці» з інтерактивним візуалом",
          why: "Замінює нудні блоки тексту на секції 50/50 з інтерактивними міні-інтерфейсами, живими перемикачами та концентричним обрамленням."
        },
        p06: {
          title: "Тактильні мікро-взаємодії 60fps та GPU-хореографія скролу",
          why: "Додає апаратної чуйності кнопкам, вкладкам, підказкам і появам при скролі суворо на рівні GPU з підтримкою reduced-motion."
        },
        p07: {
          title: "Інтерактивний модуль порівняння «До і Після»",
          why: "Будує кришталево зрозумілий блок порівняння (розгалуження з 1 запиту на аматорський і відшліфований результат), що переконує миттєво."
        },
        p08: {
          title: "Інтерактивний живий плейграунд / мікро-інструмент",
          why: "Створює інтерактивний віджет без реєстрації з миттєвим зворотним зв’язком (калькулятор, конфігуратор або візуалізатор), що різко підвищує залученість."
        },
        p09: {
          title: "Повне налаштування Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Систематично оптимізує швидкість завантаження, інтерактивність і стабільність макета для 95–100 балів у Lighthouse Mobile."
        },
        p10: {
          title: "Локальна підмножена типографіка WOFF2 та плинна шкала",
          why: "Налаштовує чітку плинну типографіку з локальними WOFF2-шрифтами, метрично вирівняними fallback-ами та легким ритмом читання."
        },
        p11: {
          title: "Адаптивний медіа-пайплайн (AVIF/WebP, srcset, відеопостери)",
          why: "Прибирає багатомегабайтні зображення завдяки сучасному AVIF/WebP, адаптивним ширинам srcset і легким постерам для відео."
        },
        p12: {
          title: "Продакшн-дієта коду та очищення зайвих залежностей",
          why: "Видаляє невикористаний CSS, важкі сторонні бібліотеки та зайві DOM-обгортки, роблячи фронтенд легким, швидким і чистим."
        },
        p13: {
          title: "Точне доведення мобільної верстки для 390px і 320px",
          why: "Гарантує, що кожна секція, таблиця, шапка та модальне вікно відчуваються нативно на смартфонах 390px і 320px без жодного обрізання."
        },
        p14: {
          title: "Повне доведення доступності WCAG 2.2 AA та клавіатури",
          why: "Посилює контраст, клавіатурну навігацію, ARIA-стани, керування фокусом і семантичні орієнтири для впевненого проходження WCAG 2.2 AA."
        },
        p15: {
          title: "Висококонверсійні тексти та воронка без тертя (CRO)",
          why: "Прибирає порожні AI-кліше, загострює ціннісну пропозицію, оптимізує ієрархію CTA та усуває зайві бар’єри у формах заявок."
        },
        p16: {
          title: "Усі крайові стани: скелетони завантаження, порожньо, помилка та 404",
          why: "Шліфує кожен реальний крайовий стан — скелетони, порожній пошук, помилки форм і брендовану сторінку 404, щоб продукт виглядав завершеним."
        },
        p17: {
          title: "Повне технічне SEO, мета-теги, Open Graph і Sitemap",
          why: "Налаштовує чисту індексацію, унікальні title/description, canonical, картки соцмереж 1200x630, robots.txt та XML-мапи сайту."
        },
        p18: {
          title: "Архітектура зв’язаних сутностей JSON-LD Schema (@graph)",
          why: "Будує єдиний взаємопов’язаний Schema.org JSON-LD @graph, що об’єднує бренд, сайт, послуги й FAQ без жодних помилок валідації."
        },
        p19: {
          title: "Архітектура GEO та AIO для цитування в AI-пошуку",
          why: "Структурує заголовки, Answer-First резюме, семантичні таблиці порівняння, доступи ботів та /llms.txt для точного цитування в LLM."
        },
        p20: {
          title: "Чиста багатомовна система (i18n) з миттєвим перемиканням",
          why: "Підключає єдиний UI-словник із меню прапорів, збереженням мови, миттєвим оновленням DOM і нулем неперекладених залишків."
        },
        p21: {
          title: "Продакшн-заголовки безпеки та кешування (Vercel / Cloudflare)",
          why: "Генерує готові HTTP-заголовки безпеки та правила незмінного edge-кешування для Vercel, Cloudflare Pages або Netlify."
        },
        p22: {
          title: "Продакшн-форма контактів і заявок (валідація, анти-спам, доставка)",
          why: "Налаштовує форму з доступною валідацією, захистом honeypot, serverless-доставкою листів і зрозумілим відгуком для користувача."
        },
        p23: {
          title: "Безжальний аудит перед запуском і миттєвий фікс-прохід",
          why: "Змушує AI відмовитися від лестощів, перевірити кожен файл на реальні дефекти, проранжувати їх і виправити все за один чистий прохід."
        },
        p24: {
          title: "Живий деплой, власний DNS, аналітика та передача клієнту",
          why: "Створює надійний чеклист запуску від Git -> Vercel/Cloudflare, DNS/SSL, приватної аналітики та документації для передачі проєкту."
        },
        p25: {
          title: "Продакшн-архітектура Next.js App Router + Tailwind CSS v4",
          why: "Слідує офіційній архітектурі Next.js 15/16 та Tailwind v4: RSC за замовчуванням, мінімум клієнтського JS, next/font, next/image та динамічні next/og."
        },
        p26: {
          title: "Безкоштовний набір GSAP (ScrollTrigger + SplitText + Flip) та Lenis",
          why: "Створює агентську скрол-хореографію в парі з Lenis, дотримуючись gsap.context(), matchMedia() та безпеки reduced-motion."
        },
        p27: {
          title: "3D Hero на Three.js / React Three Fiber (Draco, KTX2, нуль витоків VRAM)",
          why: "Запускає плавний інтерактивний 3D hero зі стисненням Draco + KTX2, обмеженим dpr, рендером за вимогою, повним dispose() і WebP-запасним кадром."
        },
        p28: {
          title: "Supabase Postgres RLS + ідемпотентні Stripe Webhooks і Resend",
          why: "Захищає SaaS-автентифікацію, Postgres Row Level Security, перевірені вебхуки оплат Stripe та автентифіковані транзакційні листи."
        },
        p29: {
          title: "Шліфування рівня Big-Tech та Senior (C.R.A.P., сітка 8px і крайні випадки)",
          why: "Застосовує стандарти Apple HIG, Stripe і Linear: суворі відступи 4/8px, C.R.A.P., багатошарові тіні та перевірку екстремальних текстів."
        },
        p30: {
          title: "Playwright E2E, візуальна регресія та GitHub Actions CI/CD",
          why: "Налаштовує автоматичні E2E-тести Playwright, візуальні знімки на кількох екранах і ворота якості GitHub Actions перед деплоєм."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Тижні 1–2",
          title: "Основи візуальної майстерності та графічного дизайну",
          summary: "Перш ніж гнатися за фішками програм чи трендами, опануйте п’ять вічних стовпів: типографіку, ієрархію, модульні сітки, колір і негативний простір. Вони однаково керують постерами, айдентикою, мобільними застосунками й сайтами."
        },
        "phase-2": {
          weeks: "Тижні 3–4",
          title: "UI-майстерність, Auto Layout, компоненти та дизайн-системи",
          summary: "Перейдіть від статичних картинок до системного проєктування інтерфейсів. Опануйте просторову сітку 8px, дизайн-токени, інтерактивні стани компонентів і перевірку контрасту WCAG."
        },
        "phase-3": {
          weeks: "Тижні 5–6",
          title: "UX-психологія, інформаційна архітектура та юзабіліті-тестування",
          summary: "Саме це відрізняє декоратора від високооплачуваного продуктового дизайнера. Вивчіть психологію рішень користувача, сценарії без тертя, евристичний аудит і реальні тести зручності."
        },
        "phase-4": {
          weeks: "Тижні 7–8",
          title: "Веб-архітектура, впевненість у HTML/CSS, рух і продуктивність",
          summary: "Навіть якщо ви спеціалізуєтеся на дизайні, розуміння семантичного HTML, CSS Box Model, Grid/Flexbox, плинної типографіки clamp() та Core Web Vitals помножує вашу цінність на ринку."
        },
        "phase-5": {
          weeks: "Тижні 9–10",
          title: "Повне опанування SEO: технічне, On-Page та Off-Page",
          summary: "Зрозумійте, як пошукові системи сканують, рендерять, індексують і ранжують сторінки. Розкішний сайт без органічної видимості — це білборд посеред пустелі."
        },
        "phase-6": {
          weeks: "Тижні 11–12",
          title: "AIO, GEO, CEO / SXO та старший клієнтський процес",
          summary: "Об’єднайте всі навички в найзатребуванішу сьогодні компетенцію: створення сайтів і систем контенту, що перемагають у Google, отримують цитування в ChatGPT/Perplexity/Gemini й перетворюють трафік на дохід."
        },
        "phase-7": {
          weeks: "Тижні 13–14",
          title: "Сучасний AI веб-дизайнер (без коду): від брифу до запуску",
          summary: "Усе необхідне, щоб самостійно здавати повноцінні сайти агентського рівня за допомогою AI-агентів без ручного кодування: специфікації DESIGN.md, MCP-воркфлоу, Git, Vercel/Cloudflare, DNS, форми, GDPR-аналітика та передача клієнту."
        }
      }
    },

    ja: {
      /* Navigation & Common */
      skipLink: "コンテンツへ移動",
      navAtlas: "Plinta",
      navGodMode: "God-Modeガイド",
      navTools: "ツール (47)",
      navArticles: "記事",
      navHistory: "歴史",
      catArtSketch: "美術＆スケッチ",
      catArch: "建築＆デザイン史",
      catBackend: "バックエンド＆システム",
      catDevops: "セキュリティ・Git・DevOps",
      catAiEng: "AI開発＆シニア思考",
      eli5Tag: "例えるなら：",
      lvlLabel: "レベル：",
      lvlAll: "全レベル",
      lvlNewbie: "入門",
      lvlJunior: "ジュニア",
      lvlSenior: "シニア",
      navLabs: "ビジュアル実験室",
      navAiPrompts: "AIプロンプト",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "用語集 (660)",
      navRoadmap: "ロードマップ",
      themeTitle: "ダーク / ライトテーマを切り替え",
      chooseLangLabel: "言語を選択",
      menuLabel: "メニュー",

      /* Hero */
      heroBadgeNew: "NEW",
      heroPill: "30の実践的ステップバイステップWeb制作プロンプト ->",
      heroTitle: "AI Webデザイナーのためのビジュアル・クラフト・アトラス",
      heroLead: "コードを手書きすることなく、グラフィックデザイン、Next.js、GSAP、Tailwind v4、Three.js、UI/UX、Core Web Vitals、Supabase/Stripeのセキュリティ、SEO/AIO/GEOにわたる660の実務用語を体系的に習得。",
      heroCopyPill: "$ 1行の本番用マスター仕様をコピー",
      ctaLabs: "9つの実験室を開く",
      ctaPrompts: "30の実践プロンプト",
      ctaRoadmap: "ステップ別学習計画",
      ctaGlossary: "用語集 (660) へ戻る",
      copiedShort: "コピーしました！",

      /* Hero Showcase */
      scTabTokens: "60-30-10 トークン",
      scTabChecks: "ブラウザ自己診断",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "本番公開レディ",
      scTokTitle: "ミネラルペーパー + 同心円の奥行き",
      scTokDesc: "落ち着いた背景60%、一段浮き上がったカード面30%、鮮やかなコバルトのアクセント10%という規律ある配色が、ライトテーマとダークテーマの双方に静かな品格を与えます。",
      sw60: "60% 背景",
      sw30: "30% カード面",
      sw10: "10%",
      scKpiContrast: "コントラスト",
      scKpiRadii: "角丸設計",
      scKpiConcentric: "同心円",
      scKpiTheme: "テーマ",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "公開前にあらゆる画面幅を検証",
      scChkDesc: "優れたAIディレクションはデスクトップ1440pxで終わりません。タブレット768px、モバイル390px、タップ領域のサイズ、フォーカスリング、戻る/進む操作時のテーマ保持まで検証します。",
      scChk1Desc: "全セクションで横スクロール 0px",
      scChk2Desc: "すべてのボタン・リンクが >= 44x44px",
      scChk3Desc: "リロードや戻る操作でもチラつきゼロ",
      scVitTitle: "2秒未満の表示速度 & レイアウトずれゼロ",
      scVitDesc: "重要なWOFF2サブセットをプリロードし、LCP対象メディアに fetchpriority=\"high\" を設定。画像の width/height を明示し、アニメーションはGPUコンポジタ属性のみに限定します。",
      scVitClsNote: "ずれゼロ",
      scGeoTitle: "Google順位向上 & AI検索での引用獲得",
      scGeoDesc: "説明的なH2見出し直下に40〜60語のAnswer-First要約を配置し、意味的な比較HTMLテーブル、連結された JSON-LD @graph、AIクローラー許可設定、/llms.txt を組み合わせます。",
      scGeoSchema: "構造化データ",
      scGeoConnected: "連結済み",
      scGeoBots: "GEOボット",
      scGeoOpen: "許可",
      scGeoIndex: "インデックス",
      scGeoAiReady: "AI対応済み",

      /* 5-Number Cheat Sheet */
      cheat1Label: "読みやすい本文ルール",
      cheat1Rule: "本文サイズは最低16px、行間 1.55-1.65、1行あたり最大65文字相当。",
      cheat2Label: "WCAGコントラスト基準",
      cheat2Rule: "通常テキストは 4.5:1 以上、大きな見出しとアイコンは 3:1 以上を確保。",
      cheat3Label: "フィッツの法則・タップ目標",
      cheat3Rule: "モバイルのすべてのボタン、チップ、ナビゲーションリンクは高さ 44px 以上。",
      cheat4Label: "GPU Ease-Outモーション",
      cheat4Rule: "transform と opacity のみを ease-out で動かし、レイアウト移動を禁止。",
      cheat5Label: "本番スピード基準",
      cheat5Rule: "高速なHero表示 (LCP)、ずれゼロ (CLS 0)、即座のクリック応答 (INP <= 200ms)。",

      /* Craft Stories */
      storiesTitle: "汎用AI出力と本番クオリティの決定的な差を見る",
      storiesSub: "各カード内のインタラクティブスイッチをクリックして、規律ある設計がビジュアル、速度、コンバージョンをどう変えるか確認してください。",
      story1Title: "ユーザーより先に、隠れた表示・テーマの不具合を発見",
      story1Desc: "無調整のAI出力では、ページ遷移時の白いフラッシュ、390pxでのわずかな横はみ出し、遅延読み込みされたHero画像、弱いコントラストが残りがちです。下のスイッチでRound 1と修正後を比較できます。",
      storyAuditHead: "ブラウザ & テーマ検証",
      storyAuditBtnFix: "本番修正パスを実行 ->",
      storyAuditBtnRaw: "Round 1 の問題を表示",
      storyAuditR1: "Round 1 (無調整のAI出力)",
      storyAuditR2: "Round 2 (修正済み)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "表示速度と視覚的階層が実際のコンバージョンを伸ばす",
      story2Desc: "Largest Contentful Paintを1秒縮め、レイアウトのガタつきをなくすたびにモバイルの定着率が上がります。重い汎用テンプレートと無駄のない本番ビルドを比較してください。",
      storyPerfBtnUnopt: "未最適化テンプレートと比較",
      storyPerfBtnOpt: "本番最適化を適用 ->",
      storyPerfHead: "本番テレメトリ",
      storyPerfSub: "7日間のモバイル実測データ",
      kpiLcpSpeed: "LCP 速度",
      kpiClsShift: "CLS ずれ",
      kpiConversion: "コンバージョン",
      dayMon: "月", dayTue: "火", dayWed: "水", dayThu: "木", dayFri: "金", daySat: "土", daySun: "日",

      /* Prompt Fork Comparison */
      promptsTitle: "同じAIモデルでも、生まれるプロダクトは別物。",
      promptsSub: "正確なデザインの語彙と明確なステップ指示が、最初の生成から素人っぽいテンプレート感を排除します。",
      forkSharedLabel: "共通のゴール",
      forkSharedGoal: "デスクトップと390pxモバイルの双方で際立つ外観、完璧なダークモード、高いコンバージョンを備え、Google検索とAI検索の両方で評価される高速なSaaS／スタジオサイトを構築する。",
      forkBadPill: "曖昧な1行プロンプト",
      forkBadQuote: "「アニメーションとダークモードとSEOが入った、かっこいいモダンなWebサイトを作って。」",
      forkBad1: "中央寄せの汎用テキストの背後に定番の紫グラデーション",
      forkBad2: "中身のないバズワードが並ぶ3つの均等アイコンカード",
      forkBad3: "ダークモードでのページ遷移時に画面が一瞬白く光る",
      forkBad4: "390pxモバイルでの横はみ出し + 未圧縮の4MB画像",
      forkBad5: "JSON-LD Schema、OGカード、CSPヘッダーがすべて欠落",
      forkWinPill: "ステップバイステップ本番プロンプト",
      forkWinQuote: "「Step 1: 60-30-10トークン + zero-FOUC head起動。Step 2: 雰囲気のあるHero + clamp()タイポ。Step 3: 390px対応 & 44pxタップ領域。Step 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSPヘッダー。」",
      forkWin1: "ギャラリー品質のミネラル／オブシディアン階層サーフェス",
      forkWin2: "同心円のフレーミング、繊細なフィルム粒子感、60fpsの触覚応答",
      forkWin3: "Zero-FOUCテーマ + 戻る/進むキャッシュ完全同期",
      forkWin4: "1.1s LCP、0.00 CLS、WCAG 2.2 AAコントラスト検証済み",
      forkWin5: "完全なSEO/AIO/GEO + Vercel/Cloudflareセキュリティヘッダー",

      /* Disciplines */
      catAll: "すべて (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "グラフィックデザイン",
      catWeb: "Web & モーション",
      catUiux: "UI / UX & CRO",
      catSeo: "テクニカルSEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "本番運用 & セキュリティ",
      catIcm: "Workspace / ICM",
      descGraphic: "タイポグラフィ、カーニング、CMYK/RGB/Pantone、塗り足し(Bleed)、ベクター対ラスター、フィルム粒子、光学的フレーミング。",
      descWeb: "Box Model、Subgrid、Container Queries、OKLCH、Scroll-Driven Animations、View Transitions、Zero-FOUC。",
      descUiux: "ゲシュタルト心理学、フィッツとヒックの法則、WCAG 2.2 AA、Optimistic UI、スケルトンローダー、高CVフォーム。",
      descSeo: "クロール/インデックス衛生、検索意図、トピッククラスター、連結 Schema JSON-LD @graph、Core Web Vitals。",
      descAiSearch: "AI Overviews、ChatGPT/Perplexityでの引用、OAI-SearchBot許可、エンティティ一貫性、llms.txt、SXO。",
      descAiWork: "CSP & HSTSセキュリティヘッダー、Brotli/Edge CDNキャッシュ、Vercel/Cloudflare DNS、GDPR解析、納品手順。",

      /* 9 Visual Labs */
      labsTitle: "9つのインタラクティブ・ビジュアル実験室",
      labsSub: "すべての図解がWebと印刷の厳密な仕様に数学的に準拠しています。スライダーやプリセットを動かして、デザインの原則を体感してください。",
      tab1: "タイポ & 印刷",
      tab2: "Box Model & グリッド",
      tab3: "60-30-10 & WCAG",
      tab4: "ゲシュタルト & トークン",
      tab5: "検索 & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "モーション曲線",
      tab8: "階層構造 & CRO",
      tab9: "OKLCH 生成ツール",
      lab1SampleHead: "文字組みの技とリズム",
      lab1SampleBody: "本文の最適な1行の長さ (Measure) は欧文55〜75文字 (ch)、行間 1.55〜1.65 が基準です。大きなディスプレイ見出しは letter-spacing を -0.02em〜-0.04em に詰めると引き締まります。",
      lab1Size: "見出しサイズ",
      lab1Tracking: "トラッキング (letter-spacing)",
      lab1Leading: "行間 (line-height)",
      lab1Measure: "行長 (Measure)",
      lab1Print1: "ロゴと文字は緑のセーフゾーンの内側に収めます。",
      lab1Print2: "背景は外側の3mm塗り足し(Bleed)までしっかり伸ばします。",
      lab2Sizing: "box-sizing (正確な寸法を比較)",
      lab2Width: "指定幅 (width)",
      lab2Padding: "内側余白 (Padding)",
      lab2Border: "枠線 (Border)",
      lab2Margin: "外側余白 (Margin)",
      lab3PreviewTitle: "60-30-10 配分 & リアルタイム WCAG コントラスト",
      lab3PreviewDesc: "本文テキスト (16px) には >= 4.5:1 のコントラスト比 (WCAG AA) が必要です。アクセントカラーは主要なCTAのみに限定します。",
      lab3Cta: "10% アクセント CTA",
      lab3Ratio: "コントラスト比",
      lab3Presets: "60-30-10 パレットプリセット",
      lab3Preset1: "ミネラルコバルト",
      lab3Preset2: "オブシディアン・ダーク",
      lab3Preset3: "ボタニカル",
      lab3Preset4: "シグナルコーラル",
      lab3Ink: "文字色 HEX",
      lab3Bg: "背景色 HEX",
      lab4Prox: "近接",
      lab4ProxD: "すべてを重い枠線で囲わなくても、余白の間隔だけで要素を明快にグループ化できます。",
      lab4Sim: "類同",
      lab4SimD: "色と形を揃えることで、同じ役割やステータスであることを瞬時に伝えられます。",
      lab4Clos: "閉合 (カニッツァの三角形)",
      lab4ClosD: "輪郭線が描かれていなくても、脳は欠けた部分を補ってひとつの図形として認識します。",
      lab4Cont: "連続",
      lab4ContD: "視線はレイアウトやチャート上の滑らかな流れのラインを自然に追いかけます。",
      lab4Fig: "図と地",
      lab4FigD: "明確な明度差によって、ダイアログや主要カードを背景からくっきり手前に浮かび上がらせます。",
      lab4Com: "共通領域",
      lab4ComD: "ほのかな背景色の面を使うと、太い枠線よりも素早く要素のまとまりを示せます。",
      lab4Tokens: "3層構造のデザイン・トークン・カスケード",
      lab4Fitts: "フィッツの法則 (タップ領域)",
      lab5Info: "情報収集クエリ",
      lab5Comm: "比較・検討クエリ",
      lab5Trans: "地域 / 今すぐ購入",
      lab5SeoH: "オーガニック順位",
      lab5AioH: "AI Overviews",
      lab5GeoH: "LLM 引用",
      lab5CeoH: "UX & コンバージョン",
      lab5CwvTitle: "Core Web Vitals (厳密なしきい値)",
      lab5Lcp: "LCP (読み込み速度)",
      lab5Inp: "INP (応答性)",
      lab5Cls: "CLS (視覚的安定性)",
      lab6Title: "1次元 Flexbox vs. 2次元 CSS Grid",
      lab6Desc: "1軸のバーやボタン列には Flexbox を、2次元のBentoレイアウトやページ全体の骨格には CSS Grid を使い分けます。",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3カラム",
      lab6Gap: "コンテナ間隔 (Gap)",
      lab7Linear: "Linear (機械的: UIでは避ける)",
      lab7EaseIn: "Ease-In (クリック直後が重く感じる)",
      lab7EaseOut: "Ease-Out (キレのあるUI標準)",
      lab7Spring: "触覚的なスプリング・オーバーシュート",
      lab7Title: "すべてのUIで Ease-Out が選ばれる理由を体感",
      lab7Desc: "4つのパックはまったく同じミリ秒でゴールしますが、Ease-Outは1フレーム目から即座に動き出すため圧倒的に俊敏に感じられます。",
      lab7Dur: "トランジション時間",
      lab7Btn: "レース開始 (曲線を比較)",
      lab8BeforeBtn: "改善前: 全要素が同じ強さで雑然",
      lab8AfterBtn: "改善後: フォン・レストルフ効果の階層",
      lab8Sub: "文章も価格も同一のまま、視覚的ヒエラルキーだけを変えています。",
      lab8Rec: "おすすめ",
      lab8NoteBefore: "改善前: 同じ太さ、競合する枠線、焦点ゼロのため、訪問者は迷って(ヒックの法則)離脱します。",
      lab8NoteAfter: "改善後: 明確なサイズ対比、推奨プランへの集中、60-30-10の節度あるアクセントで瞬時に判断できます。",
      lab9Title: "OKLCH ライト & ダーク・トークン生成器",
      lab9Desc: "色相(Hue)の角度を1つ動かすだけで、知覚的に調和したライトペーパー背景、ダークオブシディアン背景、鮮やかなアクセントのCSSトークンを即時生成します。",
      lab9Hue: "ブランド色相角 (0-360°)",
      lab9Chroma: "アクセント彩度 (Chroma)",
      lab9Copy: "Light & Dark CSSトークンをコピー",
      lab9Copied: "CSSトークンをコピーしました！",

      /* Launch Gate */
      gateTitle: "インタラクティブ本番 Launch Gate",
      gateSub: "すでにクリアしている技術項目にチェックを入れてください。未達成のギャップだけを修正するステップバイステップのAIプロンプトを自動生成してコピーできます。",
      gateScoreLabel: "公開スコア",
      gateCopyFix: "未チェック項目用のAI修正プロンプトをコピー",
      gateReset: "チェックをリセット",
      gateReadyAll: "16/16 公開準備完了！",
      gateCopiedPrefix: "修正プロンプトをコピーしました！",
      gateRemainingTpl: "{done}/{total} 合格 — 残り {left} 項目",
      gateTrackVisual: "視覚 & テーマ",
      gateTrackSpeed: "速度 & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "セキュリティ & 公開",

      /* Prompts Studio */
      bpTitle: "30の本番レベルWeb制作プロンプト",
      bpSub: "魅せるWebサイト、Next.js + Tailwind v4、無料版GSAP + Lenis、Three.js 3D、Supabase RLS + Stripe、WCAG AA、GEO、セキュリティヘッダーに対応した明快な5ステッププロンプト。",
      bpViewAll: "Prompt Studio を開く (全30種 + ライブ変数置換)",
      promptsPageTitle: "30の本番Web制作AIプロンプト",
      promptsPageLead: "下の欄にプロジェクト情報を一度入力するだけで、全30種類の設計図がリアルタイムに書き換わります。高品質な構築、Next.js、GSAP、Three.js 3D、Supabase/Stripe、SEO/GEO、Playwright CIまで網羅。",
      promptsSearchPh: "ステップ検索: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] プロジェクト名",
      varNicheLabel: "[NICHE] 業界・領域",
      varAudienceLabel: "[AUDIENCE] ターゲット顧客",
      varMoodLabel: "[MOOD] ビジュアルトーン",
      varProjectPh: "例: Atelier Solis",
      varNichePh: "例: ブティック建築スタジオ",
      varAudiencePh: "例: 住宅オーナー・起業家",
      varMoodPh: "例: 建築的ミネラルペーパー + コバルト",
      pCatAll: "すべて (30)",
      pCatBuild: "01. 魅せる基盤構築",
      pCatCraft: "02. インタラクティブ & モーション",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. 速度 & Vitals",
      pCatUx: "05. モバイル & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. 本番運用 & 公開",
      promptLangNote: "英語プロンプト (AI精度最適化)",
      copyBtn: "プロンプトをコピー",
      copiedBtn: "コピーしました！",
      emptyPrompts: "一致するプロンプトが見つかりませんでした:",

      /* Gallery */
      gal1Title: "グラフィックの技 & 色彩システム",
      gal1Sub: "CMYK、Pantone、Bleed、視覚的階層",
      gal2Title: "UIシステム & インタラクティブ設計",
      gal2Sub: "デザイン・トークン、OKLCH、WCAG AA",
      gal3Title: "余白、グリッド & 表示速度",
      gal3Sub: "Subgrid、60fpsモーション、Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "現代の検索マトリクス: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "検索およびコンバージョン各領域の正確な違いと、本番サイトで最適化すべきポイントを整理。",
      thAcronym: "略称",
      thFullName: "正式名称",
      thSurface: "対象領域",
      thOptimize: "最適化する要素",
      thKpi: "主要 KPI",
      mxSeoOpt: "クロール/インデックス衛生、Core Web Vitals、On-Page階層、Schema JSON-LD、トピッククラスター、被リンク。",
      mxSeoKpi: "検索順位、クリック数、CTR",
      mxAioOpt: "H2直下の40〜60語 Answer-First要約、クリーンなHTMLリスト、E-E-A-Tの根拠提示。",
      mxAioKpi: "AI Overview での引用数",
      mxGeoOpt: "検証可能な数値、HTML比較テーブル、Entity Schema (sameAs)、AI検索ボット許可、/llms.txt。",
      mxGeoKpi: "LLMでの引用シェア",
      mxCeoOpt: "SEOとGEOの双方を支える体系的な専門コンテンツ発信 (ピラー + クラスター + インタラクティブツール)。",
      mxCeoKpi: "トピック権威性",
      mxSxoOpt: "1.8秒未満の高速読み込み、明快なモバイルUI、摩擦のないフォーム、わかりやすい視覚的階層。",
      mxSxoKpi: "コンバージョン率 (%)",

      /* Encyclopedia */
      glossaryTitle: "完全百科事典: クラフト & スタック 660用語",
      glossarySub: "グラフィックデザイン、Next.js App Router、GSAP、Tailwind v4、Three.js、Big-Techデザインシステム、Supabase RLS、Stripe、SEO/AIO/GEOの実務概念660語を検索。",
      searchPlaceholder: "660用語を検索: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "習得済み",
      loadMore: "さらに用語を読み込む",
      showAll: "660語すべて表示",
      practiceTag: "実務 / AIでの活用:",
      emptyTerms: "該当する用語が見つかりませんでした:",

      /* FAQs */
      faqTitle: "よくある質問",
      faq1Q: "Plinta を使うのにコードを書ける必要がありますか？",
      faq1A: "いいえ。すべての用語、ビジュアル実験室、5ステッププロンプトは、コードを手書きせずにAIツール (Antigravity, Claude, Cursor, Lovable, Bolt) を指揮して本番サイトを出荷する現代のデザイナー向けに書かれています。",
      faq2Q: "Plinta は完全に無料でオープンソースですか？",
      faq2A: "はい。MITライセンスのもと公開されており、課金壁、ログイン登録、APIキーは一切不要です。高額なデザイン講座で教えられる知識をここにオープンにまとめています。",
      faq3Q: "なぜAIプロンプトの本文自体は英語のままなのですか？",
      faq3A: "14言語のどれでサイトを閲覧していても、プロンプトのテンプレートを厳密な英語に保つことで、AIコーディングモデルがCSS、WCAG、SEO、セキュリティ仕様を最高精度で遵守できるようになります。",
      faq4Q: "Prompt Studio のカスタマイズ機能はどう使いますか？",
      faq4A: "AIプロンプトページを開き、プロジェクト名・業界・ターゲット・ビジュアルトーンを一度入力するだけで、全30種類の本番設計図がリアルタイムに書き換わり、ワンクリックでコピーできます。",
      faq5Q: "Launch Gate のチェック進捗は保存されますか？",
      faq5A: "はい。チェックリスト、習得済み用語、ロードマップのタスク、テーマ選択、言語設定はすべてブラウザの localStorage にローカル保存され、トラッキングは一切行われません。",
      faq6Q: "これらのプロンプトは React、Next.js、素の HTML のどれでも使えますか？",
      faq6A: "はい。各ステップはトークン、同心円レイアウト、Core Web Vitals、アクセシビリティ、連結Schema、HTTPセキュリティヘッダーなど、あらゆる技術スタックに共通するWeb工学の基本に基づいています。",

      /* Resources & Footer */
      resourcesTitle: "36の公式ドキュメント・デザインシステム・公開標準",
      resourcesSub: "Apple、Google、Stripe、Shopify、Next.js、GSAP、Tailwind CSS、Three.js、Supabase、Vercel、Cloudflare、W3C の一次ドキュメント。",
      supportTitle: "より優れたサイトを無料で設計・公開しよう",
      supportDesc: "現代のAI Webデザイナーのためのオープンソース・ビジュアル教材。30の本番プロンプトや7フェーズのロードマップを活用し、気に入ったらGitHubでスターをお願いします。",
      btnGithubRepo: "GitHub リポジトリ",
      footerResources: "リソース",
      footerProject: "プロジェクト",
      footerFaq: "よくある質問",
      footerTag: "現代のAI Webデザイナーのための14言語オープン・ビジュアルリファレンス",
      footerLegal: "MITライセンス · トラッキングなし · 課金壁なし",

      /* Roadmap & 404 */
      roadmapTitle: "ステップバイステップ 7フェーズ習得カリキュラム",
      roadmapLead: "手動コーディングなしで本番品質のプロジェクトを完成させる現代のAIデザイナー向けに設計された、最適な学習順序に沿って進めましょう。",
      progressPlan: "カリキュラム進捗",
      errTitle: "HTTP 404: グリッド外のページです",
      errDesc: "このURLは存在しません。クリーンな本番アーキテクチャでは、テーマ状態を即座に維持したまま正しい404ステータスと明確な戻り導線を返します。",
      errBack: "Plinta トップへ戻る",

      nonBgNotice: "UI、9つの実験室、Launch Gate、FAQ、プロンプトのタイトルと解説、ロードマップ概要は自然な日本語に翻訳されています。AIコーディングモデル向けのプロンプト本文テンプレートと660用語の詳細定義は、最高の技術精度を保つため国際標準の英語で提供しています。",

      auditBefore: [
        { k: "theme-fouc", d: "ダークモードでのページ遷移時に一瞬白く点滅する", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "画面幅390pxで横スクロールバー (+28px) が発生", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero画像に loading='lazy' が指定されている (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "補助テキストのコントラスト比が 3.2:1 (4.5:1 以上が必要)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "CSP または HSTS セキュリティヘッダー設定が未実装", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "head起動スクリプト + bfcache同期が有効", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "1440 / 768 / 390 / 320px すべてではみ出しゼロ", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2プリロード済み (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "すべての文字・ダークサーフェスが >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff 設定済み", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "<head>内の Zero-FOUC ダーク/ライト起動スクリプト + bfcache pageshow 同期",
        g2: "規律ある 60-30-10 カラートークン & 同心円の角丸 (border-radius) 設計",
        g3: "390px と 320px での横スクロールゼロ + 44px 以上のタップ領域",
        g4: "WCAG 2.2 AA コントラスト (>= 4.5:1) & 視認できる :focus-visible リング",
        g5: "Hero の LCP 画像に fetchpriority='high' を設定 (lazy-load 禁止)",
        g6: "全画像の明示的 width/height & メトリクス整合済みフォールバックフォント (CLS 0)",
        g7: "GPU専用トランジション (transform/opacity) + prefers-reduced-motion 対応",
        g8: "セルフホストのサブセット化 WOFF2 フォント + defer 指定の JS スクリプト",
        g9: "ページ固有の <title>、<meta description>、canonical & 1200x630 Open Graph",
        g10: "連結された JSON-LD @graph スキーマ (Organization + WebSite + FAQ)",
        g11: "Answer-First 40〜60語 H2 要約 + セマンティックな比較 HTML テーブル",
        g12: "robots.txt (AI検索ボット設定済み)、sitemap.xml & /llms.txt",
        g13: "HTTP セキュリティヘッダー (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "ブランド統一 404 ページ + ハニーポットスパム対策済みお問い合わせフォーム",
        g15: "APIキー/.envファイルの露出ゼロ & クリーンな .gitignore",
        g16: "HTTPS SSL 検証済み、プライバシー配慮型アナリティクス & Search Console 登録"
      },

      prompts: {
        p01: {
          title: "ステップ別フラッグシップWebサイト構築 (アワード水準)",
          why: "白紙のフォルダからテンプレート臭ゼロのギャラリー品質Webサイトまで、あらゆるAIコーディングエージェントを導く明快な5ステップ設計図。"
        },
        p02: {
          title: "フレーム付きライブプレビューを備えた雰囲気あるHeroセクション",
          why: "質感ある地平線グラデーション、均衡の取れた大見出し、フローティングガラスナビ、インタラクティブなプレビュー枠を組み合わせ、忘れられない第一印象を構築。"
        },
        p03: {
          title: "バグゼロのライト & ダークテーマ設計 (ページ遷移のチラつき解消)",
          why: "複数ページ遷移やブラウザの戻る/進むキャッシュ(bfcache)、SVG図解の配色不一致によるテーマの点滅を恒久的に根絶します。"
        },
        p04: {
          title: "環境光をまとったシグネチャー・モニュメンタルFooter",
          why: "サイト最下部を、明快な導線・コンバージョン促進・全幅ブランドワードマークを備えた象徴的なエディトリアル締めくくり帯へと変えます。"
        },
        p05: {
          title: "インタラクティブ図解を組み込んだ交互配置カード・イン・カード",
          why: "退屈な文章の塊を、ミニUIやライブトグル、同心円ハードウェア品質のフレーミングを備えた50/50交互カードへと置き換えます。"
        },
        p06: {
          title: "60fpsの触覚マイクロインタラクション & GPUスクロール演出",
          why: "reduced-motionに完全配慮しつつ、ボタンやタブ、ポップオーバー、スクロール表示にハードウェアのようなキレのある応答性を与えます。"
        },
        p07: {
          title: "インタラクティブ Before vs. After 比較証明モジュール",
          why: "1つの課題から「素人出力 vs. 完成品」へ分岐する明快な比較ブロックを構築し、違いと価値を一瞬で納得させます。"
        },
        p08: {
          title: "インタラクティブ・ライブプレイグラウンド / マイクロツール",
          why: "登録不要で即座に反応するウィジェット（計算機、コンフィギュレーター、可視化ツール）を組み込み、滞在時間と自然な被リンクを伸ばします。"
        },
        p09: {
          title: "Core Web Vitals 徹底改善: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "読み込み速度、応答性、レイアウト安定性を体系的に最適化し、Lighthouse モバイルスコア 95〜100 を達成します。"
        },
        p10: {
          title: "セルフホスト・サブセット化タイポグラフィ & 流体スケール設計",
          why: "自前ホストのWOFF2サブセット、メトリクス整合フォールバック、美しい読みリズムを備えたシャープな流体タイポグラフィを構築します。"
        },
        p11: {
          title: "レスポンシブメディアパイプライン (AVIF/WebP, srcset, 動画ポスター)",
          why: "最新のAVIF/WebP配信、レスポンシブsrcset幅、軽量な動画ポスターによって数MBに及ぶ過剰な画像・動画負荷を一掃します。"
        },
        p12: {
          title: "本番コードダイエット & 不要依存パッケージの整理",
          why: "未使用CSS、重い外部パッケージ、冗長なDOMラッパーを削ぎ落とし、軽快で高速かつ保守しやすいフロントエンドに仕上げます。"
        },
        p13: {
          title: "モバイル 390px & 320px 精密レイアウト総点検",
          why: "すべてのセクション、テーブル、ヘッダー、モーダルが390pxと320pxのスマートフォンで横切れなくネイティブに機能することを保証します。"
        },
        p14: {
          title: "完全な WCAG 2.2 AA アクセシビリティ & キーボード対応",
          why: "コントラスト、キーボード操作、ARIAステート、フォーカス管理、セマンティックランドマークを強化し、WCAG 2.2 AAをクリアします。"
        },
        p15: {
          title: "高コンバージョン・コピー刷新 & 摩擦ゼロの導線改善 (CRO)",
          why: "曖昧なAIバズワードを排除して価値の明快さを研ぎ澄まし、CTA階層と問い合わせ・登録フォームの摩擦を取り除きます。"
        },
        p16: {
          title: "全エッジケース網羅: ローディングスケルトン, 空状態, エラー & 404",
          why: "スケルトン表示、検索結果ゼロ状態、フォームエラー、統一感ある404ページなどあらゆる境界状態を磨き上げ、完成度を高めます。"
        },
        p17: {
          title: "完全テクニカルSEO, メタタグ, Open Graph & Sitemap構築",
          why: "クリーンなクロール性、固有タイトル/説明文、canonical、1200x630 SNSカード、robots.txt、XMLサイトマップを整備します。"
        },
        p18: {
          title: "連結エンティティ JSON-LD Schema (@graph) アーキテクチャ",
          why: "ブランド実体、Webサイト、サービス/商品、FAQをエラーゼロで相互連結するクリーンな Schema.org JSON-LD @graph を構築します。"
        },
        p19: {
          title: "AI検索引用のための GEO & AIO アーキテクチャ",
          why: "AI検索エンジンがブランドを正確に引用できるよう、見出し、Answer-First要約、比較テーブル、クローラー許可、/llms.txt を構造化します。"
        },
        p20: {
          title: "即時切り替え対応のクリーンな多言語 (i18n) システム",
          why: "国旗メニュー、ロケール永続化、即座のDOM更新、翻訳漏れゼロを実現するクリーンな多言語UI辞書システムを配線します。"
        },
        p21: {
          title: "本番セキュリティヘッダー & キャッシュ設定 (Vercel / Cloudflare)",
          why: "Vercel、Cloudflare Pages、Netlify向けにそのまま使えるHTTPセキュリティヘッダーと不変エッジキャッシュ規則を生成します。"
        },
        p22: {
          title: "本番対応お問い合わせ・リードフォーム (検証, スパム対策, 送信)",
          why: "アクセシブルな入力検証、ハニーポットによるスパム防御、サーバーレスメール送信、明快なユーザー応答を備えたフォームを構築します。"
        },
        p23: {
          title: "容赦ない公開前本番監査 & 一括バグ修正パス",
          why: "AIにお世辞を言わせず、全ファイルから実務上の欠陥を洗い出して重大度順に並べ、1回のクリーンなパスですべて修正させます。"
        },
        p24: {
          title: "本番公開, 独自ドメインDNS, 解析設定 & クライアント納品手順",
          why: "Git -> Vercel/Cloudflareデプロイ、DNS/SSL設定、プライバシー配慮アナリティクス、納品ドキュメントまで網羅した公開手順書を作成します。"
        },
        p25: {
          title: "Next.js App Router + Tailwind CSS v4 本番アーキテクチャ",
          why: "公式の Next.js 15/16・Tailwind v4 設計に準拠: 標準RSC、最小クライアントリーフ、next/font、next/image、Metadata API、動的 next/og カード。"
        },
        p26: {
          title: "無料版 GSAP (ScrollTrigger + SplitText + Flip) & Lenis 演出",
          why: "Lenisと同期したエージェンシー品質のアニメーションを、gsap.context()、matchMedia()、reduced-motion安全性を徹底して構築します。"
        },
        p27: {
          title: "Three.js / React Three Fiber 3D Hero (Draco, KTX2 & VRAMリークゼロ)",
          why: "Draco + KTX2圧縮、dpr上限、オンデマンド描画、完全なGPUリソース解放、WebPフォールバックを備えた軽快な3D Heroを実装します。"
        },
        p28: {
          title: "Supabase Postgres RLS + 冪等な Stripe Webhook & Resend 連携",
          why: "フルスタックSaaSの認証、Postgres Row Level Security、署名検証済みで冪等なStripe課金Webhook、認証済みメール配信を堅牢化します。"
        },
        p29: {
          title: "Big-Tech & シニア水準のクラフト仕上げ (C.R.A.P., 8pxグリッド, 境界テスト)",
          why: "Apple HIG、Stripe、Linear級の基準を適用: 厳格な4/8px余白リズム、C.R.A.P.、多層シャドウ、極端なエッジケース検証。"
        },
        p30: {
          title: "Playwright E2E, ビジュアルリグレッション & GitHub Actions CI/CD",
          why: "本番デプロイ前に品質を担保するPlaywright自動E2Eテスト、マルチ画面スナップショット、GitHub Actions品質ゲートを構築します。"
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "第1〜2週",
          title: "ビジュアル・クラフト & グラフィックデザインの基礎",
          summary: "ツールの小手先や流行を追う前に、タイポグラフィ、階層構造、グリッドシステム、色彩、余白（ネガティブスペース）という5つの普遍的な柱を習得します。これらはポスター、ブランドロゴ、アプリ、Webサイトのすべてに共通します。"
        },
        "phase-2": {
          weeks: "第3〜4週",
          title: "UI設計, Auto Layout, コンポーネント & デザインシステム",
          summary: "静的な「きれいな絵」から体系的なインターフェース設計へ移行します。8px空間グリッド、デザイン・トークン、コンポーネントの状態設計、WCAGコントラスト検証を習得します。"
        },
        "phase-3": {
          weeks: "第5〜6週",
          title: "UX心理学, 情報設計 & ユーザビリティテスト",
          summary: "ここが単なる装飾デザイナーと市場価値の高いプロダクトデザイナーの分かれ目です。人間の意思決定心理学、摩擦のない導線、ヒューリスティック評価、実践的なユーザーテストを学びます。"
        },
        "phase-4": {
          weeks: "第7〜8週",
          title: "Webアーキテクチャ, HTML/CSSの理解, モーション & パフォーマンス",
          summary: "デザイン専門であっても、セマンティックHTML、CSS Box Model、Grid/Flexbox、流体clamp()タイポグラフィ、Core Web Vitalsの仕組みを理解することで、実務能力と価値が何倍にも高まります。"
        },
        "phase-5": {
          weeks: "第9〜10週",
          title: "SEO完全習得: テクニカル・オンページ・オフページ",
          summary: "検索エンジンがどのようにクロール、レンダリング、インデックス、順位付けを行うかを習得します。どれほど美しいサイトでも、検索流入がなければ砂漠の看板と同じです。"
        },
        "phase-6": {
          weeks: "第11〜12週",
          title: "AIO, GEO, CEO / SXO & シニア・クライアントワークフロー",
          summary: "すべてのスキルを現代で最も需要の高い能力へ統合します。Googleで上位を取り、ChatGPT/Perplexity/Geminiに引用され、訪問者を実際の売上に変えるサイトとコンテンツ基盤を構築します。"
        },
        "phase-7": {
          weeks: "第13〜14週",
          title: "現代のAI Webデザイナー (ノーコード): 要件定義から本番公開まで",
          summary: "コードを手書きせずにAIエージェントを用いてエージェンシー品質のWebサイトを独力で納品するための全手順：DESIGN.md仕様書、MCP連携、Git運用、Vercel/Cloudflare公開、DNS、フォーム、GDPR解析、納品まで。"
        }
      }
    }
  });
})();
