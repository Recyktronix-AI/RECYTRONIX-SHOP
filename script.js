const DEFAULT_PRODUCTS = [
  {id:1,name:"Smartfon Pro 256 GB",category:"electronics",price:1299,image:"assets/products/smartphone.jpg",description:"Nowoczesny smartfon z pamięcią 256 GB - przestrzeń na zdjęcia, aplikacje, filmy i dokumenty. Praktyczne urządzenie do komunikacji, pracy, rozrywki i codziennego użytkowania.",stock:5,condition:"new"},
  {id:2,name:"Słuchawki Gaming Pro RGB",category:"audio",price:249,image:"assets/products/headphones.jpg",description:"Słuchawki gamingowe RGB łączące nowoczesny wygląd z funkcjonalnością. Efektowne podświetlenie i konstrukcja gamingowa do gier, rozmów internetowych i multimediów.",stock:12,condition:"new"},
  {id:3,name:"Laptop Business 16",category:"computers",price:1899,image:"assets/products/laptop.jpg",description:"Laptop z ekranem 16 cali - wygodna przestrzeń do pracy z dokumentami, przeglądania internetu i multimediów. Mobilny, do domu, biura i podróży.",stock:3,condition:"new"},
  {id:4,name:"Kamera 4K Ultra HD",category:"electronics",price:299,image:"assets/products/camera.jpg",description:"Kamera 4K do nagrywania materiałów wideo w wysokiej rozdzielczości. Do filmów, dokumentowania wydarzeń i codziennych chwil.",stock:8,condition:"new"},
  {id:5,name:"Dron Pro 4K GPS",category:"electronics",price:599,image:"assets/products/drone.jpg",description:"Dron 4K GPS z kamerą i lokalizacją satelitarną. Do fotografii z powietrza, filmów krajobrazowych i projektów kreatywnych.",stock:4,condition:"new"},
  {id:6,name:"Zestaw akcesoriów technologicznych",category:"accessories",price:199,image:"",description:"Praktyczny zestaw akcesoriów do codziennego wyposażenia elektronicznego. Uzupełnienie stanowiska komputerowego do pracy, nauki i rozrywki.",stock:20,condition:"new"}
];

const DEFAULT_CATEGORIES = [
  {id:"all", name:"Wszystkie produkty"},
  {id:"electronics", name:"Elektronika"},
  {id:"computers", name:"Komputery i IT"},
  {id:"audio", name:"Audio i Video"},
  {id:"accessories", name:"Akcesoria"},
  {id:"home", name:"Dom i biuro"},
  {id:"tools", name:"Narzędzia"},
  {id:"other", name:"Pozostałe"}
];

function loadJSON(key, fallback){
  try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }catch(e){ return fallback; }
}
function saveJSON(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

let _sp = loadJSON('recyktronix-products-v2', null); let products = (Array.isArray(_sp) && _sp.length) ? _sp : DEFAULT_PRODUCTS.slice();
let categories = loadJSON('recyktronix-categories', null) || DEFAULT_CATEGORIES.slice();
if (!localStorage.getItem('recyktronix-products-v2')) saveJSON('recyktronix-products-v2', products);
if (!localStorage.getItem('recyktronix-categories')) saveJSON('recyktronix-categories', categories);

function saveProducts(){ saveJSON('recyktronix-products-v2', products); }
function saveCategories(){ saveJSON('recyktronix-categories', categories); }

const translations = {
  pl: {
    search: "Szukaj produktów, kategorii, modelu...",
    categories: "KATEGORIE",
    allProducts: "Wszystkie produkty",
    electronics: "Elektronika",
    computers: "Komputery i IT",
    audio: "Audio i Video",
    accessories: "Akcesoria",
    home: "Dom i biuro",
    tools: "Narzędzia",
    other: "Pozostałe",
    aiTitle: "RECYKTRONIX AI",
    aiDesc: "Twój asystent zakupowy. Porady, dobór sprzętu i pomoc technologiczna.",
    openAI: "Otwórz AI",
    featured: "Wybrane produkty",
    sort: "Sortowanie",
    recommended: "Polecane",
    priceAsc: "Cena rosnąco",
    priceDesc: "Cena malejąco",
    nameAZ: "Nazwa A–Z",
    noProducts: "Nie znaleziono produktów.", condAll: "Wszystkie", navAbout: "O nas", navTerms: "Regulamin", navPrivacy: "Polityka prywatności", navShipping: "Dostawa i zwroty", navApk: "APK", payTitle: "Metody płatności", payPalDesc: "Szybka i bezpieczna płatność", payBankTitle: "Przelew bankowy", payBankDesc: "Dostępny przelew SEPA", payBlikDesc: "Szybka płatność mobilna", payCryptoDesc: "Przyjmujemy kryptowaluty — BTC, ETH/EVM, SOL, TRX", payBtn: "Zapłać przez PayPal", condNew: "Nowe", condUsed: "Używane", badgeUsed: "używany", payViaTelegram: "📩 Dane płatności w Telegramie", payShowBlik: "👁 Pokaż kod BLIK", payHideBlik: "🙈 Ukryj kod BLIK",
    navHome:"Start",navProducts:"Produkty",navPromos:"Promocje",navNew:"Nowości",navAi:"RECYKTRONIX AI",navHelp:"Pomoc",navContact:"Kontakt",
    offerEyebrow:"NASZA OFERTA",stripQ1:"✦ Jakość biznesowa",stripQ2:"⚙ Profesjonalna obsługa",stripQ3:"◇ Wyselekcjonowany asortyment",
    helpTitle:"RECYKTRONIX – technologia w jednym miejscu",helpDesc:"Zapoznaj się z naszą ofertą i skontaktuj się z nami, jeśli potrzebujesz pomocy w wyborze produktu.",
    newsTitle:"Newsletter",newsDesc:"Zapisz się, aby otrzymywać informacje o nowościach, promocjach i poradach technologicznych.",newsPh:"Twój adres e-mail",newsBtn:"Zapisz się",newsBad:"Podaj poprawny adres e-mail.",newsDup:"Ten adres jest już zapisany.",newsOk:"Dziękujemy! Zapisaliśmy Twój adres. Wkrótce napiszemy z nowościami.",
    cartTitle:"Koszyk",cartDiscount:"Rabat członkowski −5%",cartTotalLbl:"Razem:",checkoutBtn:"DALEJ DO PŁATNOŚCI",
    payModalTitle:"Zapłać przelewem",payAmountLbl:"Kwota:",payOrderLbl:"Zamówienie:",payClose:"Zamknij",payNoteTxt:"Zeskanuj kod telefonem — otworzy się Telegram @BetaTester91 z gotową wiadomością o zamówieniu. Tam ustalimy szczegóły płatności.",
    footerContact:"Kontakt:",footerTg:"Telegram:",footerRights:"Wszelkie prawa zastrzeżone.",footerInvite:"zapraszamy do kontaktu!",
    aiWelcome:"Witaj! Jestem asystentem RECYKTRONIX AI. W czym mogę pomóc?",aiPlaceholder:"Wpisz wiadomość...",aiSend:"Wyślij",
    shipFromLbl:"Wysyłka z",shipToLbl:"do",shipCarrierLbl:"Przewoźnik:",addListing:"＋ Dodaj ogłoszenie",
    comTitle:"Opinie klientów",comDesc:"Podziel się swoją opinią o sklepie RECYKTRONIX.",comNamePh:"Twoje imię",comTextPh:"Twój komentarz...",comBtn:"Dodaj opinię",comEmpty:"Brak opinii — bądź pierwszy!",comBad:"Podaj imię i komentarz.",comThanks:"Dziękujemy za opinię!",
    lstTitle:"Dodaj ogłoszenie",lstNamePh:"Nazwa (AI może zaproponować)",lstAi:"✨ AI: wycena + opis",lstAgreeQ:"Czy zgadzasz się z wyceną AI?",lstYes:"✓ Tak, zgadzam się",lstEdit:"✎ Edytuj ręcznie",lstPublish:"Opublikuj ogłoszenie",lstPricePh:"Cena EUR",lstDescPh:"Opis",
    lstNeedPhoto:"Najpierw wybierz zdjęcie.",lstAiNeedCfg:"AI wymaga konfiguracji.",lstAiDone:"AI uzupełniło pola — zaakceptuj lub edytuj.",lstAiFail:"uzupełnij pola ręcznie.",lstAccepted:"Akceptujesz wycenę AI.",lstDone:"Ogłoszenie opublikowane!",lstNeedPrice:"Podaj cenę.",lstDefaultName:"Nowe ogłoszenie",lstBadPhoto:"Nie udało się wczytać zdjęcia.",
    benefits1: "Bezpieczne płatności",
    benefits2: "Pomoc PL / DE",
    benefits3: "Wsparcie AI Shadow",
    benefits4: "Obsługa zwrotów",
    benefits5: "Pomoc PL / DE",
    heroTitle: "RECYKTRONIX",
    heroSubtitle: "Business Pro",
    heroDesc: "Nowoczesna technologia. Sprawdzony sprzęt. Profesjonalna obsługa.",
    checkOffer: "SPRAWDŹ OFERTĘ",
    contact: "Kontakt:",
    rights: "Wszelkie prawa zastrzeżone.",
    cart: "Koszyk",
    favorites: "Ulubione",
    account: "Konto",
    addedToCart: "Dodano do koszyka",
    updatedFavorites: "Zaktualizowano ulubione",
    cartEmpty: "Koszyk jest pusty",
    showingFavorites: "Wyświetlasz ulubione produkty",
    showingAll: "Wyświetlasz wszystkie produkty",
    products: "produkty",
    total: "Razem",
    heroEyebrow: "TECHNOLOGIA • JAKOŚĆ • ZAUFANIE",
    heroCaption: "PREMIUM SKLEP TECHNOLOGICZNY",
    rodoTitle: "RODO - Zgoda na przetwarzanie danych",
    rodoAdmin: "Administratorem danych osobowych jest RECYKTRONIX z siedzibą w Polsce.",
    rodoPurpose: "Przetwarzamy dane w celu realizacji zamówień, obsługi zapytań i marketingu.",
    rodoRights: "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu.",
    rodoL4a: "Szczegóły w", rodoPrivacy: "Polityce prywatności",
    rodoAccept: "Akceptuję", rodoDecline: "Odrzuć",
    copyBtn: "📋 Kopiuj", copiedOk: "Skopiowano do schowka", copiedFail: "Nie udało się skopiować",
    authLoginTab: "Logowanie", authRegisterTab: "Rejestracja",
    authNote: "Konto daje rabat −5% i historię zamówień.", accountTitle: "Konto",
    blikCodeLbl: "Kod BLIK:"
  },
  de: {
    search: "Produkte, Kategorien, Modell suchen...",
    categories: "KATEGORIEN",
    allProducts: "Alle Produkte",
    electronics: "Elektronik",
    computers: "Computer & IT",
    audio: "Audio & Video",
    accessories: "Zubehör",
    home: "Haus & Büro",
    tools: "Werkzeuge",
    other: "Sonstige",
    aiTitle: "RECYKTRONIX AI",
    aiDesc: "Ihr Einkaufsassistent. Beratung, Produktauswahl und technische Hilfe.",
    openAI: "AI öffnen",
    featured: "Ausgewählte Produkte",
    sort: "Sortieren",
    recommended: "Empfohlen",
    priceAsc: "Preis aufsteigend",
    priceDesc: "Preis absteigend",
    nameAZ: "Name A–Z",
    noProducts: "Keine Produkte gefunden.", condAll: "Alle", navAbout: "Über uns", navTerms: "AGB", navPrivacy: "Datenschutzerklärung", navShipping: "Versand & Rückgabe", navApk: "APK", payTitle: "Zahlungsmethoden", payPalDesc: "Schnelle und sichere Zahlung", payBankTitle: "Banküberweisung", payBankDesc: "SEPA-Überweisung verfügbar", payBlikDesc: "Schnelle mobile Zahlung", payCryptoDesc: "Kryptowährungen — BTC, ETH/EVM, SOL, TRX", payBtn: "Mit PayPal zahlen", condNew: "Neu", condUsed: "Gebraucht", badgeUsed: "gebraucht", payViaTelegram: "📩 Zahlungsdaten per Telegram", payShowBlik: "👁 BLIK-Code anzeigen", payHideBlik: "🙈 BLIK-Code ausblenden",
    navHome:"Start",navProducts:"Produkte",navPromos:"Angebote",navNew:"Neuheiten",navAi:"RECYKTRONIX AI",navHelp:"Hilfe",navContact:"Kontakt",
    offerEyebrow:"UNSER ANGEBOT",stripQ1:"✦ Business-Qualität",stripQ2:"⚙ Professioneller Service",stripQ3:"◇ Kuratiertes Sortiment",
    helpTitle:"RECYKTRONIX – Technik an einem Ort",helpDesc:"Entdecken Sie unser Sortiment und kontaktieren Sie uns, wenn Sie Hilfe bei der Produktauswahl benötigen.",
    newsTitle:"Newsletter",newsDesc:"Abonnieren Sie Neuigkeiten, Aktionen und Technik-Tipps.",newsPh:"Ihre E-Mail-Adresse",newsBtn:"Abonnieren",newsBad:"Bitte geben Sie eine gültige E-Mail-Adresse ein.",newsDup:"Diese Adresse ist bereits eingetragen.",newsOk:"Danke! Ihre Adresse wurde gespeichert. Wir melden uns bald.",
    cartTitle:"Warenkorb",cartDiscount:"Mitglieder-Rabatt −5%",cartTotalLbl:"Gesamt:",checkoutBtn:"WEITER ZUR ZAHLUNG",
    payModalTitle:"Per Überweisung zahlen",payAmountLbl:"Betrag:",payOrderLbl:"Bestellung:",payClose:"Schließen",payNoteTxt:"Code mit dem Handy scannen — Telegram @BetaTester91 öffnet sich mit Ihrer Bestellnachricht.",
    footerContact:"Kontakt:",footerTg:"Telegram:",footerRights:"Alle Rechte vorbehalten.",footerInvite:"kontaktieren Sie uns!",
    aiWelcome:"Hallo! Ich bin der RECYKTRONIX AI Assistent. Wie kann ich helfen?",aiPlaceholder:"Nachricht eingeben...",aiSend:"Senden",
    shipFromLbl:"Versand aus",shipToLbl:"nach",shipCarrierLbl:"Zusteller:",addListing:"＋ Anzeige hinzufügen",
    comTitle:"Kundenbewertungen",comDesc:"Teilen Sie Ihre Meinung über RECYKTRONIX.",comNamePh:"Ihr Name",comTextPh:"Ihr Kommentar...",comBtn:"Bewertung hinzufügen",comEmpty:"Noch keine Bewertungen — sein Sie der Erste!",comBad:"Name und Kommentar erforderlich.",comThanks:"Danke für Ihre Bewertung!",
    lstTitle:"Anzeige hinzufügen",lstNamePh:"Name (KI kann vorschlagen)",lstAi:"✨ KI: Preis + Beschreibung",lstAgreeQ:"Stimmen Sie der KI-Bewertung zu?",lstYes:"✓ Ja, ich stimme zu",lstEdit:"✎ Manuell bearbeiten",lstPublish:"Anzeige veröffentlichen",lstPricePh:"Preis EUR",lstDescPh:"Beschreibung",
    lstNeedPhoto:"Bitte zuerst ein Foto wählen.",lstAiNeedCfg:"KI erfordert Konfiguration.",lstAiDone:"KI hat Felder ausgefüllt — akzeptieren oder bearbeiten.",lstAiFail:"füllen Sie die Felder manuell aus.",lstAccepted:"Sie akzeptieren die KI-Bewertung.",lstDone:"Anzeige veröffentlicht!",lstNeedPrice:"Bitte Preis angeben.",lstDefaultName:"Neue Anzeige",lstBadPhoto:"Foto konnte nicht geladen werden.",
    benefits1: "Sichere Zahlungen",
    benefits2: "Hilfe PL / DE",
    benefits3: "AI-Shadow-Support",
    benefits4: "Rückgabe-Service",
    benefits5: "Hilfe PL / DE",
    heroTitle: "RECYKTRONIX",
    heroSubtitle: "Business Pro",
    heroDesc: "Moderne Technologie. Geprüfte Ausrüstung. Professioneller Service.",
    checkOffer: "ANGEBOT PRÜFEN",
    contact: "Kontakt:",
    rights: "Alle Rechte vorbehalten.",
    cart: "Warenkorb",
    favorites: "Merkliste",
    account: "Konto",
    addedToCart: "Zum Warenkorb hinzugefügt",
    updatedFavorites: "Merkliste aktualisiert",
    cartEmpty: "Der Warenkorb ist leer",
    showingFavorites: "Sie sehen Ihre Favoriten",
    showingAll: "Sie sehen alle Produkte",
    products: "Produkte",
    total: "Gesamt",
    heroEyebrow: "TECHNOLOGIE • QUALITÄT • VERTRAUEN",
    heroCaption: "PREMIUM-TECHNOLOGIESHOP",
    rodoTitle: "DSGVO - Einwilligung zur Datenverarbeitung",
    rodoAdmin: "Verantwortlicher für personenbezogene Daten ist RECYKTRONIX mit Sitz in Polen.",
    rodoPurpose: "Wir verarbeiten Daten zur Abwicklung von Bestellungen, Beantwortung von Anfragen und für Marketing.",
    rodoRights: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.",
    rodoL4a: "Details in der", rodoPrivacy: "Datenschutzerklärung",
    rodoAccept: "Ich akzeptiere", rodoDecline: "Ablehnen",
    copyBtn: "📋 Kopieren", copiedOk: "In die Zwischenablage kopiert", copiedFail: "Kopieren fehlgeschlagen",
    authLoginTab: "Anmelden", authRegisterTab: "Registrieren",
    authNote: "Konto gibt 5% Rabatt und Bestellhistorie.", accountTitle: "Konto",
    blikCodeLbl: "BLIK-Code:"
  },
  en: {
    search: "Search products, categories, model...",
    categories: "CATEGORIES",
    allProducts: "All products",
    electronics: "Electronics",
    computers: "Computers & IT",
    audio: "Audio & Video",
    accessories: "Accessories",
    home: "Home & Office",
    tools: "Tools",
    other: "Other",
    aiTitle: "RECYKTRONIX AI",
    aiDesc: "Your shopping assistant. Advice, product selection and technical help.",
    openAI: "Open AI",
    featured: "Featured products",
    sort: "Sort",
    recommended: "Recommended",
    priceAsc: "Price ascending",
    priceDesc: "Price descending",
    nameAZ: "Name A–Z",
    noProducts: "No products found.", condAll: "All", navAbout: "About us", navTerms: "Terms", navPrivacy: "Privacy Policy", navShipping: "Shipping & Returns", navApk: "APK", payTitle: "Payment Methods", payPalDesc: "Fast and secure payment", payBankTitle: "Bank Transfer", payBankDesc: "SEPA transfer available", payBlikDesc: "Quick mobile payment", payCryptoDesc: "Cryptocurrencies accepted — BTC, ETH/EVM, SOL, TRX", payBtn: "Pay with PayPal", condNew: "New", condUsed: "Used", badgeUsed: "used", payViaTelegram: "📩 Get payment details on Telegram", payShowBlik: "👁 Show BLIK code", payHideBlik: "🙈 Hide BLIK code",
    navHome:"Home",navProducts:"Products",navPromos:"Promotions",navNew:"New",navAi:"RECYKTRONIX AI",navHelp:"Help",navContact:"Contact",
    offerEyebrow:"OUR OFFER",stripQ1:"✦ Business quality",stripQ2:"⚙ Professional service",stripQ3:"◇ Curated selection",
    helpTitle:"RECYKTRONIX – technology in one place",helpDesc:"Browse our offer and contact us if you need help choosing a product.",
    newsTitle:"Newsletter",newsDesc:"Subscribe for news, promotions and tech tips.",newsPh:"Your email address",newsBtn:"Subscribe",newsBad:"Please enter a valid email address.",newsDup:"This address is already subscribed.",newsOk:"Thank you! Your address has been saved. We'll write soon.",
    cartTitle:"Cart",cartDiscount:"Member discount −5%",cartTotalLbl:"Total:",checkoutBtn:"PROCEED TO PAYMENT",
    payModalTitle:"Pay by bank transfer",payAmountLbl:"Amount:",payOrderLbl:"Order:",payClose:"Close",payNoteTxt:"Scan the code with your phone — Telegram @BetaTester91 opens with your order message.",
    footerContact:"Contact:",footerTg:"Telegram:",footerRights:"All rights reserved.",footerInvite:"get in touch!",
    aiWelcome:"Hello! I am the RECYKTRONIX AI assistant. How can I help?",aiPlaceholder:"Type a message...",aiSend:"Send",
    shipFromLbl:"Ships from",shipToLbl:"to",shipCarrierLbl:"Carrier:",addListing:"＋ Add listing",
    comTitle:"Customer reviews",comDesc:"Share your opinion about RECYKTRONIX.",comNamePh:"Your name",comTextPh:"Your comment...",comBtn:"Post review",comEmpty:"No reviews yet — be the first!",comBad:"Please enter name and comment.",comThanks:"Thanks for your review!",
    lstTitle:"Add listing",lstNamePh:"Name (AI can suggest)",lstAi:"✨ AI: price + description",lstAgreeQ:"Do you agree with the AI valuation?",lstYes:"✓ Yes, I agree",lstEdit:"✎ Edit manually",lstPublish:"Publish listing",lstPricePh:"Price EUR",lstDescPh:"Description",
    lstNeedPhoto:"Please choose a photo first.",lstAiNeedCfg:"AI requires configuration.",lstAiDone:"AI filled the fields — accept or edit.",lstAiFail:"fill the fields manually.",lstAccepted:"You accepted the AI valuation.",lstDone:"Listing published!",lstNeedPrice:"Please enter a price.",lstDefaultName:"New listing",lstBadPhoto:"Could not load the photo.",
    benefits1: "Secure payments",
    benefits2: "Help PL / DE",
    benefits3: "AI Shadow support",
    benefits4: "Return service",
    benefits5: "Help PL / DE",
    heroTitle: "RECYKTRONIX",
    heroSubtitle: "Business Pro",
    heroDesc: "Modern technology. Verified equipment. Professional service.",
    checkOffer: "CHECK OFFER",
    contact: "Contact:",
    rights: "All rights reserved.",
    cart: "Cart",
    favorites: "Favorites",
    account: "Account",
    addedToCart: "Added to cart",
    updatedFavorites: "Favorites updated",
    cartEmpty: "Cart is empty",
    showingFavorites: "Showing favorites",
    showingAll: "Showing all products",
    products: "products",
    total: "Total",
    heroEyebrow: "TECHNOLOGY • QUALITY • TRUST",
    heroCaption: "PREMIUM TECHNOLOGY STORE",
    rodoTitle: "GDPR - Consent to data processing",
    rodoAdmin: "The data controller is RECYKTRONIX based in Poland.",
    rodoPurpose: "We process data to fulfil orders, handle enquiries and for marketing.",
    rodoRights: "You have the right to access, rectify, erase, restrict processing, data portability and to object.",
    rodoL4a: "Details in the", rodoPrivacy: "Privacy Policy",
    rodoAccept: "I accept", rodoDecline: "Decline",
    copyBtn: "📋 Copy", copiedOk: "Copied to clipboard", copiedFail: "Copy failed",
    authLoginTab: "Sign in", authRegisterTab: "Sign up",
    authNote: "Account gives 5% discount and order history.", accountTitle: "Account",
    blikCodeLbl: "BLIK code:"
  },
  nl: {
    search: "Zoek producten, categorieën, model...",
    categories: "CATEGORIEËN",
    allProducts: "Alle producten",
    electronics: "Elektronica",
    computers: "Computers & IT",
    audio: "Audio & Video",
    accessories: "Accessoires",
    home: "Huis & Kantoor",
    tools: "Gereedschap",
    other: "Overig",
    aiTitle: "RECYKTRONIX AI",
    aiDesc: "Uw winkelassistent. Advies, productselectie en technische hulp.",
    openAI: "Open AI",
    featured: "Uitgelichte producten",
    sort: "Sorteren",
    recommended: "Aanbevolen",
    priceAsc: "Prijs oplopend",
    priceDesc: "Prijs aflopend",
    nameAZ: "Naam A–Z",
    noProducts: "Geen producten gevonden.", condAll: "Alle", condNew: "Nieuw", navAbout: "Over ons", navTerms: "Voorwaarden", navPrivacy: "Privacybeleid", navShipping: "Verzending & Retouren", navApk: "APK", payTitle: "Betaalmethoden", payPalDesc: "Snelle en veilige betaling", payBankTitle: "Bankoverschrijving", payBankDesc: "SEPA-overboeking beschikbaar", payBlikDesc: "Snelle mobiele betaling", payCryptoDesc: "Cryptovaluta geaccepteerd — BTC, ETH/EVM, SOL, TRX", payBtn: "Betalen met PayPal", condUsed: "Gebruikt", badgeUsed: "gebruikt", payViaTelegram: "📩 Betaalgegevens via Telegram", payShowBlik: "👁 BLIK-code tonen", payHideBlik: "🙈 BLIK-code verbergen",
    navHome:"Start",navProducts:"Producten",navPromos:"Acties",navNew:"Nieuw",navAi:"RECYKTRONIX AI",navHelp:"Help",navContact:"Contact",
    offerEyebrow:"ONS AANBOD",stripQ1:"✦ Zakelijke kwaliteit",stripQ2:"⚙ Professionele service",stripQ3:"◇ Geselecteerd assortiment",
    helpTitle:"RECYKTRONIX – technologie op één plek",helpDesc:"Bekijk ons assortiment en neem contact op als u hulp nodig heeft bij het kiezen van een product.",
    newsTitle:"Nieuwsbrief",newsDesc:"Abonneer u voor nieuws, acties en technologietips.",newsPh:"Uw e-mailadres",newsBtn:"Abonneren",newsBad:"Voer een geldig e-mailadres in.",newsDup:"Dit adres is al ingeschreven.",newsOk:"Bedankt! Uw adres is opgeslagen. We schrijven bald.",
    cartTitle:"Winkelwagen",cartDiscount:"Ledenkorting −5%",cartTotalLbl:"Totaal:",checkoutBtn:"DOOR NAAR BETALING",
    payModalTitle:"Betalen per overboeking",payAmountLbl:"Bedrag:",payOrderLbl:"Bestelling:",payClose:"Sluiten",payNoteTxt:"Scan de code met je telefoon — Telegram @BetaTester91 opent met je bestelfbericht.",
    footerContact:"Contact:",footerTg:"Telegram:",footerRights:"Alle rechten voorbehouden.",footerInvite:"neem contact op!",
    aiWelcome:"Hallo! Ik ben de RECYKTRONIX AI assistent. Hoe kan ik helpen?",aiPlaceholder:"Typ een bericht...",aiSend:"Verzenden",
    shipFromLbl:"Verzending uit",shipToLbl:"naar",shipCarrierLbl:"Vervoerder:",addListing:"＋ Advertentie plaatsen",
    comTitle:"Klantbeoordelingen",comDesc:"Deel uw mening over RECYKTRONIX.",comNamePh:"Uw naam",comTextPh:"Uw reactie...",comBtn:"Beoordeling plaatsen",comEmpty:"Nog geen beoordelingen — wees de eerste!",comBad:"Vul naam en reactie in.",comThanks:"Bedankt voor uw beoordeling!",
    lstTitle:"Advertentie plaatsen",lstNamePh:"Naam (AI kan voorstellen)",lstAi:"✨ AI: prijs + beschrijving",lstAgreeQ:"Akkoord met de AI-taxatie?",lstYes:"✓ Ja, ik ga akkoord",lstEdit:"✎ Handmatig bewerken",lstPublish:"Advertentie plaatsen",lstPricePh:"Prijs EUR",lstDescPh:"Beschrijving",
    lstNeedPhoto:"Kies eerst een foto.",lstAiNeedCfg:"AI vereist configuratie.",lstAiDone:"AI vulde de velden in — accepteer of bewerk.",lstAiFail:"vul de velden handmatig in.",lstAccepted:"U accepteert de AI-taxatie.",lstDone:"Advertentie geplaatst!",lstNeedPrice:"Geef een prijs op.",lstDefaultName:"Nieuwe advertentie",lstBadPhoto:"Foto laden mislukt.",
    benefits1: "Veilige betalingen",
    benefits2: "Hulp PL / DE",
    benefits3: "AI Shadow-ondersteuning",
    benefits4: "Retourservice",
    benefits5: "Hulp PL / DE",
    heroTitle: "RECYKTRONIX",
    heroSubtitle: "Business Pro",
    heroDesc: "Moderne technologie. Geverifieerde apparatuur. Professionele service.",
    checkOffer: "AANBOD BEKIJKEN",
    contact: "Contact:",
    rights: "Alle rechten voorbehouden.",
    cart: "Winkelwagen",
    favorites: "Favorieten",
    account: "Account",
    addedToCart: "Toegevoegd aan winkelwagen",
    updatedFavorites: "Favorieten bijgewerkt",
    cartEmpty: "Winkelwagen is leeg",
    showingFavorites: "Favorieten worden getoond",
    showingAll: "Alle producten worden getoond",
    products: "producten",
    total: "Totaal",
    heroEyebrow: "TECHNOLOGIE • KWALITEIT • VERTROUWEN",
    heroCaption: "PREMIUM TECHNOLOGIEWINKEL",
    rodoTitle: "AVG - Toestemming voor gegevensverwerking",
    rodoAdmin: "Verwerkingsverantwoordelijke is RECYKTRONIX gevestigd in Polen.",
    rodoPurpose: "Wij verwerken gegevens voor orderverwerking, het beantwoorden van vragen en marketing.",
    rodoRights: "U heeft recht op inzage, rectificatie, verwijdering, beperking van de verwerking, overdraagbaarheid en bezwaar.",
    rodoL4a: "Details in het", rodoPrivacy: "Privacybeleid",
    rodoAccept: "Ik accepteer", rodoDecline: "Weigeren",
    copyBtn: "📋 Kopiëren", copiedOk: "Gekopieerd naar klembord", copiedFail: "Kopiëren mislukt",
    authLoginTab: "Inloggen", authRegisterTab: "Registreren",
    authNote: "Account geeft 5% korting en bestelhistoriek.", accountTitle: "Account",
    blikCodeLbl: "BLIK-code:"
  },
  ru: {
    search: "Поиск товаров, категорий, модели...",
    categories: "КАТЕГОРИИ",
    allProducts: "Все товары",
    electronics: "Электроника",
    computers: "Компьютеры и IT",
    audio: "Аудио и видео",
    accessories: "Аксессуары",
    home: "Дом и офис",
    tools: "Инструменты",
    other: "Прочее",
    aiTitle: "RECYKTRONIX AI",
    aiDesc: "Ваш помощник по покупкам. Советы, подбор техники и техническая помощь.",
    openAI: "Открыть AI",
    featured: "Избранные товары",
    sort: "Сортировка",
    recommended: "Рекомендуемые",
    priceAsc: "Цена по возрастанию",
    priceDesc: "Цена по убыванию",
    nameAZ: "Название А–Я",
    noProducts: "Товары не найдены.", condAll: "Все", navAbout: "О нас", navTerms: "Условия", navPrivacy: "Политика конфиденциальности", navShipping: "Доставка и возврат", navApk: "APK", payTitle: "Способы оплаты", payPalDesc: "Быстрый и безопасный платёж", payBankTitle: "Банковский перевод", payBankDesc: "Доступен перевод SEPA", payBlikDesc: "Быстрая мобильная оплата", payCryptoDesc: "Принимаем криптовалюты — BTC, ETH/EVM, SOL, TRX", payBtn: "Оплатить через PayPal", condNew: "Новые", condUsed: "Б/у", badgeUsed: "б/у", payViaTelegram: "📩 Данные для оплаты в Telegram", payShowBlik: "👁 Показать код BLIK", payHideBlik: "🙈 Скрыть код BLIK",
    navHome:"Главная",navProducts:"Товары",navPromos:"Акции",navNew:"Новинки",navAi:"RECYKTRONIX AI",navHelp:"Помощь",navContact:"Контакты",
    offerEyebrow:"НАШЕ ПРЕДЛОЖЕНИЕ",stripQ1:"✦ Бизнес-качество",stripQ2:"⚙ Профессиональный сервис",stripQ3:"◇ Отборный ассортимент",
    helpTitle:"RECYKTRONIX – технологии в одном месте",helpDesc:"Ознакомьтесь с нашим предложением и свяжитесь с нами, если нужна помощь в выборе товара.",
    newsTitle:"Рассылка",newsDesc:"Подпишитесь на новости, акции и советы по технике.",newsPh:"Ваш email",newsBtn:"Подписаться",newsBad:"Введите корректный email.",newsDup:"Этот адрес уже подписан.",newsOk:"Спасибо! Адрес сохранён. Скоро напишем.",
    cartTitle:"Корзина",cartDiscount:"Скидка участника −5%",cartTotalLbl:"Итого:",checkoutBtn:"ПЕРЕЙТИ К ОПЛАТЕ",
    payModalTitle:"Оплата переводом",payAmountLbl:"Сумма:",payOrderLbl:"Заказ:",payClose:"Закрыть",payNoteTxt:"Отсканируйте код телефоном — откроется Telegram @BetaTester91 с вашим заказом.",
    footerContact:"Контакт:",footerTg:"Telegram:",footerRights:"Все права защищены.",footerInvite:"свяжитесь с нами!",
    aiWelcome:"Здравствуйте! Я ассистент RECYKTRONIX AI. Чем могу помочь?",aiPlaceholder:"Введите сообщение...",aiSend:"Отправить",
    shipFromLbl:"Отправка из",shipToLbl:"в",shipCarrierLbl:"Перевозчик:",addListing:"＋ Добавить объявление",
    comTitle:"Отзывы покупателей",comDesc:"Поделитесь мнением о RECYKTRONIX.",comNamePh:"Ваше имя",comTextPh:"Ваш комментарий...",comBtn:"Оставить отзыв",comEmpty:"Отзывов пока нет — будьте первым!",comBad:"Введите имя и комментарий.",comThanks:"Спасибо за отзыв!",
    lstTitle:"Добавить объявление",lstNamePh:"Название (AI может предложить)",lstAi:"✨ AI: цена + описание",lstAgreeQ:"Согласны с оценкой AI?",lstYes:"✓ Да, согласен",lstEdit:"✎ Изменить вручную",lstPublish:"Опубликовать объявление",lstPricePh:"Цена EUR",lstDescPh:"Описание",
    lstNeedPhoto:"Сначала выберите фото.",lstAiNeedCfg:"AI требует настройки.",lstAiDone:"AI заполнил поля — примите или отредактируйте.",lstAiFail:"заполните поля вручную.",lstAccepted:"Вы приняли оценку AI.",lstDone:"Объявление опубликовано!",lstNeedPrice:"Укажите цену.",lstDefaultName:"Новое объявление",lstBadPhoto:"Не удалось загрузить фото.",
    benefits1: "Безопасные платежи",
    benefits2: "Помощь PL / DE",
    benefits3: "Поддержка AI Shadow",
    benefits4: "Возврат товара",
    benefits5: "Помощь PL / DE",
    heroTitle: "RECYKTRONIX",
    heroSubtitle: "Business Pro",
    heroDesc: "Современные технологии. Проверенная техника. Профессиональный сервис.",
    checkOffer: "СМОТРЕТЬ ПРЕДЛОЖЕНИЯ",
    contact: "Контакт:",
    rights: "Все права защищены.",
    cart: "Корзина",
    favorites: "Избранное",
    account: "Аккаунт",
    addedToCart: "Добавлено в корзину",
    updatedFavorites: "Избранное обновлено",
    cartEmpty: "Корзина пуста",
    showingFavorites: "Показаны избранные товары",
    showingAll: "Показаны все товары",
    products: "товары",
    total: "Итого",
    heroEyebrow: "ТЕХНОЛОГИИ • КАЧЕСТВО • ДОВЕРИЕ",
    heroCaption: "PREMIUM МАГАЗИН ТЕХНИКИ",
    rodoTitle: "GDPR - Согласие на обработку данных",
    rodoAdmin: "Оператором персональных данных является RECYKTRONIX (Польша).",
    rodoPurpose: "Мы обрабатываем данные для выполнения заказов, ответов на запросы и маркетинга.",
    rodoRights: "Вы имеете право на доступ, исправление, удаление, ограничение обработки, переносимость данных и возражение.",
    rodoL4a: "Подробнее в", rodoPrivacy: "Политике конфиденциальности",
    rodoAccept: "Принимаю", rodoDecline: "Отклонить",
    copyBtn: "📋 Копировать", copiedOk: "Скопировано в буфер обмена", copiedFail: "Не удалось скопировать",
    authLoginTab: "Вход", authRegisterTab: "Регистрация",
    authNote: "Аккаунт даёт скидку 5% и историю заказов.", accountTitle: "Аккаунт",
    blikCodeLbl: "Код BLIK:"
  }
};

let currentLang = localStorage.getItem('recyktronix-lang') || 'pl';
let selectedCategory="all",conditionFilter="all",searchQuery="",favorites=[],cart=[],showFavoritesOnly=false;
const grid=document.getElementById("productGrid");
const emptyMessage=document.getElementById("emptyMessage");
const toast=document.getElementById("toast");

function formatPrice(price){
  const locale = currentLang === 'pl' ? 'pl-PL' : currentLang === 'de' ? 'de-DE' : currentLang === 'en' ? 'en-US' : currentLang === 'nl' ? 'nl-NL' : 'ru-RU';
  return new Intl.NumberFormat(locale,{style:"currency",currency:"EUR"}).format(price);
}
function showToast(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer=setTimeout(()=>toast.classList.remove("show"),2500);
}
function updateCounters(){
  document.getElementById("cartCount").textContent=cart.length;
  document.getElementById("favoritesCount").textContent=favorites.length;
}
function t(key){
  return translations[currentLang]?.[key] || translations.pl[key] || key;
}
function renderProducts(){
  let filtered=products.filter(product=>{
    const categoryMatch=selectedCategory==="all"||product.category===selectedCategory;
    const q=searchQuery.toLowerCase();const searchMatch=!q||product.name.toLowerCase().includes(q)||(product.description||"").toLowerCase().includes(q)||categoryLabel({id:product.category,name:product.category}).toLowerCase().includes(q);
    const favoritesMatch=!showFavoritesOnly||favorites.includes(product.id);
    const conditionMatch=conditionFilter==="all"||(product.condition||"new")===conditionFilter;
    return categoryMatch&&searchMatch&&favoritesMatch&&conditionMatch;
  });
  const sort=document.getElementById("sortProducts").value;
  if(sort==="priceAsc")filtered.sort((a,b)=>a.price-b.price);
  if(sort==="priceDesc")filtered.sort((a,b)=>b.price-a.price);
  if(sort==="name")filtered.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML="";
  filtered.forEach(product=>{
    const card=document.createElement("article");card.className="product-card";
    const imageArea=product.image
      ? `<img src="${product.image}" alt="${product.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="image-placeholder" style="display:none">R</span>`
      : `<span class="image-placeholder">R</span>`;
    card.innerHTML=`
      <div class="product-image">${imageArea}
        <button class="favorite ${favorites.includes(product.id)?"selected":""}" data-favorite="${product.id}" aria-label="${t('favorites')}">${favorites.includes(product.id)?"♥":"♡"}</button>
      </div>
      <div class="product-info"><h3>${product.name}</h3>
        <p class="product-category">${categoryLabel(categories.find(c=>c.id===product.category)||{id:product.category,name:product.category})}${product.condition==="used"?` · <span class="cond-badge used">${t('badgeUsed')}</span>`:''}</p>
        ${product.description?`<p class="product-desc">${product.description}</p>`:""}
        <div class="product-bottom"><span class="product-price">${formatPrice(product.price)}</span>
          <div style="display:flex;gap:5px">
            <button class="add-cart" data-cart="${product.id}" aria-label="${t('cart')}">🛒</button>
            <a href="https://t.me/BetaTester91?text=${encodeURIComponent('Interesuje mnie produkt: '+product.name+' (ID: '+product.id+')')}" target="_blank" class="contact-btn" title="Kontakt">✉</a>
          </div>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  emptyMessage.hidden=filtered.length>0;emptyMessage.textContent=t('noProducts');updateCounters();
}
function categoryLabel(cat){
  // domyślne kategorie mają tłumaczenia, własne pokazują nazwę
  if (cat.id === 'all') return t('allProducts');
  const translated = t(cat.id);
  return translated === cat.id ? cat.name : translated;
}

function renderCategories(){
  const list = document.getElementById("categoryList");
  if (!list) return;
  list.innerHTML = "";
  categories.forEach(cat=>{
    const btn=document.createElement("button");
    btn.className="category"+(selectedCategory===cat.id?" active":"");
    btn.dataset.category=cat.id;
    btn.textContent=categoryLabel(cat);
    btn.addEventListener("click",()=>{
      document.querySelectorAll(".category").forEach(item=>item.classList.remove("active"));
      btn.classList.add("active");selectedCategory=cat.id;showFavoritesOnly=false;if(cat.id==="all"){conditionFilter="all";document.querySelectorAll("#conditionTabs .cond-tab").forEach(b=>b.classList.remove("active"));}renderProducts();
    });
    list.appendChild(btn);
  });
}

function updateLanguage(){
  document.querySelectorAll("#langNav button").forEach(b=>b.classList.toggle("active",b.dataset.lang===currentLang));
  (()=>{const si=document.getElementById("searchInput");if(si)si.placeholder=t('search');})();
  const catTitle=document.getElementById("categoriesTitle");
  if (catTitle) catTitle.textContent=t('categories');
  renderCategories();
  // benefits tłumaczone przez data-i18n (benefits1, benefits3)
  (()=>{const _e=document.querySelector(".ai-card h3");if(_e)_e.textContent=t('aiTitle');})();
  (()=>{const _e=document.querySelector(".ai-card p");if(_e)_e.textContent=t('aiDesc');})();
  (()=>{const _e=document.querySelector(".ai-card .ai-button");if(_e)_e.textContent=t('navApk')+" →";})();
  (()=>{const _e=document.querySelector(".section-heading h2");if(_e)_e.textContent=t('featured');})();
  (()=>{const so=document.getElementById("sortProducts");if(so&&so.options[0])so.options[0].textContent=t('recommended');})();
  (()=>{const so=document.getElementById("sortProducts");if(so&&so.options[1])so.options[1].textContent=t('priceAsc');})();
  (()=>{const so=document.getElementById("sortProducts");if(so&&so.options[2])so.options[2].textContent=t('priceDesc');})();
  const condKeyMap={all:'condAll',new:'condNew',used:'condUsed'};
  document.querySelectorAll("#conditionTabs .cond-tab").forEach(b=>{
    b.textContent=t(condKeyMap[b.dataset.cond]||'condAll');
  });
  (()=>{const so=document.getElementById("sortProducts");if(so&&so.options[3])so.options[3].textContent=t('nameAZ');})();
  (()=>{const _e=document.querySelector(".hero h1");if(_e)_e.textContent=t('heroTitle');})();
  (()=>{const _e=document.querySelector(".hero h2 span");if(_e)_e.textContent=t('heroSubtitle');})();
  (()=>{const _e=document.querySelector(".hero p");if(_e)_e.textContent=t('heroDesc');})();
  (()=>{const _e=document.querySelector(".primary-button");if(_e)_e.textContent=t('checkOffer')+" →";})();
  (()=>{const _e=document.querySelector(".footer-brand span");if(_e)_e.textContent=t('heroSubtitle');})();
  (()=>{const _e=document.querySelector('.footer-links a[href="o-nas.html"]');if(_e)_e.textContent=t('navAbout');})();
  (()=>{const _e=document.querySelector('.footer-links a[href="legal/terms-and-conditions.html"]');if(_e)_e.textContent=t('navTerms');})();
  (()=>{const _e=document.querySelector('.footer-links a[href="legal/privacy-policy.html"]');if(_e)_e.textContent=t('navPrivacy');})();
  (()=>{const _e=document.querySelector('.footer-links a[href="legal/returns-and-complaints.html"]');if(_e)_e.textContent=t('navShipping');})();
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.placeholder=t(el.dataset.i18nPh);});
  renderProducts();
  localStorage.setItem('recyktronix-lang',currentLang);
}
// Google SearchAction: ?q= fraza -> wstaw do wyszukiwarki
(function(){
  const q=new URLSearchParams(location.search).get("q");
  if(q){const inp=document.getElementById("searchInput");if(inp){inp.value=q;searchQuery=q;}}
})();
document.getElementById("searchInput").addEventListener("input",event=>{searchQuery=event.target.value;renderProducts();});
document.getElementById("searchButton").addEventListener("click",()=>{searchQuery=document.getElementById("searchInput").value;renderProducts();});
document.getElementById("sortProducts").addEventListener("change",renderProducts);
grid.addEventListener("click",event=>{
  const favoriteButton=event.target.closest("[data-favorite]");
  const cartButton=event.target.closest("[data-cart]");
  const openCard=event.target.closest(".product-card");
  if(openCard&&!favoriteButton&&!cartButton){const h3=openCard.querySelector("h3");if(h3){try{const v=JSON.parse(localStorage.getItem("recyktronix-viewed")||"[]");v.push(h3.textContent.trim());localStorage.setItem("recyktronix-viewed",JSON.stringify(v.slice(-20)));}catch(_){}}}
  if(favoriteButton){
    const id=Number(favoriteButton.dataset.favorite);
    favorites=favorites.includes(id)?favorites.filter(item=>item!==id):[...favorites,id];
    renderProducts();showToast(t('updatedFavorites'));
  }
  if(cartButton){
    const id=Number(cartButton.dataset.cart),product=products.find(item=>item.id===id);
    if(product){cart.push(id);updateCounters();showToast(t('addedToCart')+": "+product.name);}
  }
});
document.getElementById("favoritesButton").addEventListener("click",()=>{
  showFavoritesOnly=!showFavoritesOnly;selectedCategory="all";
  document.querySelectorAll(".category").forEach(item=>item.classList.toggle("active",item.dataset.category==="all"));
  renderProducts();showToast(showFavoritesOnly?t('showingFavorites'):t('showingAll'));
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
});
const cartModal=document.getElementById("cartModal");

function renderCart(){
  const itemsEl=document.getElementById("cartItems");
  const totalEl=document.getElementById("cartTotal");
  const checkoutBtn=document.getElementById("checkoutBtn");
  itemsEl.innerHTML="";
  if(!cart.length){
    itemsEl.innerHTML=`<p class="cart-empty">${t('cartEmpty')}</p>`;
    totalEl.textContent=formatPrice(0);
    checkoutBtn.disabled=true;
    return;
  }
  checkoutBtn.disabled=false;
  let total=0;
  cart.forEach((id,idx)=>{
    const p=products.find(item=>item.id===id);
    if(!p)return;
    total+=p.price;
    const row=document.createElement("div");
    row.className="cart-item";
    row.innerHTML=`
      <div class="cart-item-info">
        <strong>${p.name}</strong>
        <span>${formatPrice(p.price)}</span>
      </div>
      <button class="cart-remove" data-idx="${idx}" title="Usuń">×</button>`;
    itemsEl.appendChild(row);
  });
  totalEl.textContent=formatPrice(cartTotalAmount());
  const discRow=document.getElementById("cartDiscount");
  if(discRow)discRow.style.display=window.RECY_MEMBER?"flex":"none";
}

document.getElementById("cartButton").addEventListener("click",()=>{
  renderCart();
  cartModal.style.display="flex";
});
document.getElementById("closeCart").addEventListener("click",()=>{
  cartModal.style.display="none";
});
cartModal.addEventListener("click",(e)=>{
  if(e.target===cartModal)cartModal.style.display="none";
});
document.getElementById("cartItems").addEventListener("click",(e)=>{
  const btn=e.target.closest("[data-idx]");
  if(btn){
    cart.splice(Number(btn.dataset.idx),1);
    updateCounters();renderCart();
  }
});
// --- Płatność QR (Przelew na telefon / EPDU) ---
const payModal=document.getElementById("payModal");
const DEFAULT_PAY_NOTE=document.getElementById("payNote")?document.getElementById("payNote").innerHTML:"";
const DEFAULT_PAY_TITLE=document.querySelector("#payModal .cart-header h3")?document.querySelector("#payModal .cart-header h3").textContent:"";

function cartTotalAmount(){
  const t=cart.reduce((s,id)=>s+(products.find(i=>i.id===id)?.price||0),0);
  return window.RECY_MEMBER?Math.round(t*95)/100:t;
}

function openPaymentQR(){
  if(!cart.length)return;
  const total=cartTotalAmount();
  const orderNo="RCK-"+Date.now().toString(36).toUpperCase();
  const title=`Zamowienie ${orderNo}`;
  // QR = link do Telegrama @BetaTester91 z gotowym zamówieniem - bez danych odbiorcy
  const memberEmail=window.RECY_USER&&window.RECY_USER.email?` (klient: ${window.RECY_USER.email})`:"";
  let shipInfo="";
  try{
    const sh=JSON.parse(localStorage.getItem("recyktronix-ship")||"{}");
    if(sh.from&&sh.to)shipInfo=` | Wysylka: ${sh.from}→${sh.to}${sh.carrier?", kurier: "+sh.carrier:""}`;
  }catch(_){}
  const tgMsg=`Zamowienie ${orderNo} na ${formatPrice(total)}${memberEmail}${shipInfo}`;
  const qrText=`https://t.me/BetaTester91?start=${encodeURIComponent(tgMsg)}`;
  const box=document.getElementById("payQr");
  box.innerHTML="";
  if(typeof QRCode!=="undefined"){
    new QRCode(box,{text:qrText,width:230,height:230,correctLevel:QRCode.CorrectLevel.M,colorDark:"#eef6ff",colorLight:"#0b1421"});
  }else{
    box.innerHTML=`<p style="color:var(--muted);font-size:.85rem">Ładuję kod QR...</p>`;
  }
  document.getElementById("payAmount").textContent=formatPrice(total);
  document.getElementById("payTitle").textContent=title;
  document.getElementById("payNote").textContent=t("payNoteTxt");
  (()=>{const _e=document.querySelector("#payModal .cart-header h3");if(_e)_e.textContent=t("payModalTitle");})();
  cartModal.style.display="none";
  payModal.style.display="flex";
  window.dispatchEvent(new CustomEvent("recytronix:checkout",{detail:{orderNo,total,items:cart.slice()}}));
}

document.getElementById("checkoutBtn").addEventListener("click",openPaymentQR);
document.getElementById("closePay").addEventListener("click",()=>{payModal.style.display="none";});
document.getElementById("payDoneBtn").addEventListener("click",()=>{payModal.style.display="none";});
payModal.addEventListener("click",(e)=>{if(e.target===payModal)payModal.style.display="none";});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("langNav").addEventListener("click",event=>{
  const btn=event.target.closest("button[data-lang]");
  if(!btn)return;
  currentLang=btn.dataset.lang;
  updateLanguage();
  renderProducts();
});

// Interface switcher
document.getElementById("interfaceSwitch").addEventListener("click",()=>{
  const current = localStorage.getItem('recyktronix-interface') || 'default';
  const next = current === 'default' ? 'alt' : 'default';
  localStorage.setItem('recyktronix-interface', next);
  document.body.classList.toggle('alt-interface', next === 'alt');
  showToast(next === 'alt' ? 'Interfejs: Alternatywny' : 'Interfejs: Domyślny');
});

// Admin Panel
const adminButton=document.getElementById("adminButton");
const adminModal=document.getElementById("adminModal");
const closeAdmin=document.getElementById("closeAdmin");
const adminTabs=document.querySelectorAll(".admin-tab");
const adminSections=document.querySelectorAll(".admin-section");

const ADMIN_SHA256="0bf3b6764b8c7ea2dc6c42074f365ec3e3c31349d245525277068b2badb72848";
async function adminAuth(){
  if(sessionStorage.getItem("recyktronix-admin")==="1")return true;
  const pass=prompt("Panel administratora — haslo:");
  if(pass===null)return false;
  const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(pass));
  const hex=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
  if(hex===ADMIN_SHA256){sessionStorage.setItem("recyktronix-admin","1");return true;}
  showToast("Zle haslo");
  return false;
}
adminButton.addEventListener("click",async()=>{
  if(!(await adminAuth()))return;
  adminModal.style.display="flex";
  loadAdminData();
});

closeAdmin.addEventListener("click",()=>{
  adminModal.style.display="none";
});

adminTabs.forEach(tab=>{
  tab.addEventListener("click",()=>{
    adminTabs.forEach(t=>t.classList.remove("active"));
    adminSections.forEach(s=>s.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`admin${tab.dataset.tab.charAt(0).toUpperCase()+tab.dataset.tab.slice(1)}`).classList.add("active");
  });
});

function populateCategorySelect(){
  const sel=document.getElementById("prodCategory");
  if(!sel)return;
  sel.innerHTML="";
  categories.filter(c=>c.id!=="all").forEach(c=>{
    const opt=document.createElement("option");
    opt.value=c.id;opt.textContent=c.name;
    sel.appendChild(opt);
  });
}

function loadAdminData(){
  populateCategorySelect();
  // Load products
  const productList=document.getElementById("adminProductList");
  productList.innerHTML="";
  products.forEach(p=>{
    const item=document.createElement("div");
    item.className="admin-item";
    item.innerHTML=`
      <div class="admin-item-info">
        <div class="admin-item-name">${p.name}</div>
        <div class="admin-item-details">${formatPrice(p.price)} | ${p.category} | stock: ${p.stock??0} | ${p.condition||"new"}</div>
      </div>
      <div class="admin-item-actions">
        <button class="edit-btn" data-edit="${p.id}">Edit</button>
        <button class="delete-btn" data-del-prod="${p.id}">Delete</button>
      </div>`;
    productList.appendChild(item);
  });

  // Load categories
  const categoryList=document.getElementById("adminCategoryList");
  categoryList.innerHTML="";
  categories.filter(c=>c.id!=="all").forEach(cat=>{
    const inUse=products.some(p=>p.category===cat.id);
    const item=document.createElement("div");
    item.className="admin-item";
    item.innerHTML=`
      <div class="admin-item-info">
        <div class="admin-item-name">${cat.name} <small>(${cat.id})</small></div>
        ${inUse?'<div class="admin-item-details">in use</div>':''}
      </div>
      <div class="admin-item-actions">
        <button class="delete-btn" data-del-cat="${cat.id}">Delete</button>
      </div>`;
    categoryList.appendChild(item);
  });

  // Users (local demo list)
  const users=loadJSON('recyktronix-users',[]);
  const userList=document.getElementById("adminUserList");
  userList.innerHTML=users.length
    ? users.map(u=>`<div class="admin-item"><div class="admin-item-info"><div class="admin-item-name">${u.name||u}</div></div></div>`).join("")
    : '<p class="admin-hint">Brak zarejestrowanych użytkowników.</p>';

  // Settings
  const s=loadJSON('recyktronix-settings',{});
  document.getElementById("siteName").value=s.name||"RECYKTRONIX";
  document.getElementById("siteEmail").value=s.email||"recyktronix@gmail.com";
  document.getElementById("sitePhone").value=s.phone||"";
  document.getElementById("siteDesc").value=s.desc||"";
}

// Product delete/edit delegation
document.getElementById("adminProductList").addEventListener("click",(e)=>{
  const del=e.target.closest("[data-del-prod]");
  const edit=e.target.closest("[data-edit]");
  if(del){
    const id=Number(del.dataset.delProd);
    products=products.filter(p=>p.id!==id);
    saveProducts();renderProducts();loadAdminData();
    showToast("Product deleted");
  }
  if(edit){
    const id=Number(edit.dataset.edit);
    const p=products.find(item=>item.id===id);
    if(!p)return;
    const name=prompt("Name:",p.name);if(name===null)return;
    const price=parseFloat(prompt("Price EUR:",p.price));if(isNaN(price))return;
    const stock=parseInt(prompt("Stock:",p.stock??0),10);
    const desc=prompt("Description:",p.description||"");
    p.name=name;p.price=price;if(!isNaN(stock))p.stock=stock;if(desc!==null)p.description=desc;
    saveProducts();renderProducts();loadAdminData();
    showToast("Product updated");
  }
});

document.getElementById("adminCategoryList").addEventListener("click",(e)=>{
  const del=e.target.closest("[data-del-cat]");
  if(!del)return;
  const id=del.dataset.delCat;
  if(products.some(p=>p.category===id)){showToast("Category in use - cannot delete");return;}
  categories=categories.filter(c=>c.id!==id);
  saveCategories();renderCategories();populateCategorySelect();loadAdminData();
  showToast("Category deleted");
});

document.getElementById("addProductForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=document.getElementById("prodName").value.trim();
  const price=parseFloat(document.getElementById("prodPrice").value);
  const stock=parseInt(document.getElementById("prodStock").value,10)||0;
  const category=document.getElementById("prodCategory").value;
  const condition=document.getElementById("prodCondition").value;
  const desc=document.getElementById("prodDesc").value.trim();
  const image=document.getElementById("prodImage").value.trim();
  if(!name||isNaN(price))return;

  products.push({
    id:Date.now(),
    name,
    price,
    category,
    condition,
    stock,
    description:desc,
    image:image||""
  });

  saveProducts();
  renderProducts();
  loadAdminData();
  e.target.reset();
  showToast("Product added");
});

document.getElementById("addCategoryForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=document.getElementById("catName").value.trim();
  if(!name)return;
  const id="custom-"+Date.now();
  categories.push({id,name});
  saveCategories();
  renderCategories();
  populateCategorySelect();
  loadAdminData();
  e.target.reset();
  showToast(`Category "${name}" added`);
});

document.getElementById("settingsForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  saveJSON('recyktronix-settings',{
    name:document.getElementById("siteName").value.trim(),
    email:document.getElementById("siteEmail").value.trim(),
    phone:document.getElementById("sitePhone").value.trim(),
    desc:document.getElementById("siteDesc").value.trim()
  });
  applySettings();
  showToast("Settings saved");
});

function applySettings(){
  const s=loadJSON('recyktronix-settings',{});
  const brand=document.querySelector(".brand strong");
  if(brand&&s.name)brand.textContent=s.name.toUpperCase();
  const mail=document.querySelector(".footer-brand");
  if(mail&&s.name)mail.childNodes[0].textContent=s.name.toUpperCase()+" ";
  const emailLink=document.querySelector('.footer a[href^="mailto:"]');
  if(emailLink&&s.email){emailLink.href="mailto:"+s.email;emailLink.textContent=s.email;}
}

// RODO Consent
document.addEventListener("DOMContentLoaded",()=>{
  const rodoAccepted=localStorage.getItem("rodo-accepted");
  if(!rodoAccepted){
    document.getElementById("rodoModal").style.display="flex";
  }
});

document.getElementById("acceptRodo").addEventListener("click",()=>{
  localStorage.setItem("rodo-accepted","true");
  document.getElementById("rodoModal").style.display="none";
  showToast("RODO accepted");
});

document.getElementById("declineRodo").addEventListener("click",()=>{
  document.getElementById("rodoModal").style.display="none";
  showToast("RODO declined - some features may be limited");
});

// Apply saved interface
if (localStorage.getItem('recyktronix-interface') === 'alt') {
  document.body.classList.add('alt-interface');
}

// INIT przeniesiony na koniec pliku (wszystkie listenery rejestruja sie pierwsze)

// AI card link prowadzi do apki.html - bez przechwytywania

document.getElementById("closeAiChat").addEventListener("click",()=>{
  document.getElementById("aiChatModal").style.display="none";
});

// --- RECYKTRONIX AI chatbot (na stronie, bez przekierowan) ---
const aiChatStrings={
  pl:{
    greet:"Witaj! Jestem asystentem RECYKTRONIX AI. Pytaj o produkty, ceny, dostawę i płatności.",
    bye:"Miłego dnia! Jeśli coś jeszcze będzie potrzebne — jestem tu.",
    products:"Oto nasze kategorie: "+categories.map(c=>c.name).join(", ")+". Kliknij kategorię w menu po lewej, żeby zobaczyć produkty.",
    payment:"Akceptujemy wyłącznie płatności kryptowalutami: BTC, ETH/EVM, SOL, TRX (USDT TRC20), LTC oraz DOGE. Adresy znajdziesz w sekcji Płatności Krypto.",
    shipping:"Wysyłamy na terenie całej Unii Europejskiej. Koszt i czas dostawy podajemy przy zamówieniu — szczegóły w sekcji Dostawa i zwroty.",
    apk:"Aplikacje RECYKTRONIX AI na Androida znajdziesz tutaj: <a href='apki.html'>pobierz APK</a>.",
    contact:"Kontakt: e-mail recyktronix@gmail.com lub Telegram <a href='https://t.me/BetaTester91' target='_blank'>@BetaTester91</a>.",
    returns:"Zwroty i reklamacje: zobacz <a href='legal/returns-and-complaints.html'>Dostawa i zwroty</a>.",
    fallback:"Nie jestem pewien — doprecyzuj pytanie (produkt, cena, dostawa, płatność, APK). A jeśli chcesz, skontaktuję Cię z opiekunem: <a href='https://t.me/BetaTester91' target='_blank'>@BetaTester91</a>."
  },
  de:{
    greet:"Hallo! Ich bin der RECYKTRONIX AI Assistent. Fragen Sie mich zu Produkten, Preisen, Versand und Zahlung.",
    bye:"Einen schönen Tag! Melden Sie sich, wenn Sie etwas brauchen.",
    products:"Unsere Kategorien: "+categories.map(c=>c.name).join(", ")+". Klicken Sie links auf eine Kategorie, um Produkte zu sehen.",
    payment:"Wir akzeptieren ausschließlich Kryptowährungen: BTC, ETH/EVM, SOL, TRX (USDT TRC20), LTC und DOGE.",
    shipping:"Wir liefern in die gesamte Europäische Union. Versandkosten und -dauer nennen wir bei der Bestellung — Details unter Versand & Rückgabe.",
    apk:"RECYKTRONIX AI Apps für Android: <a href='apki.html'>APK herunterladen</a>.",
    contact:"Kontakt: E-Mail recyktronix@gmail.com oder Telegram <a href='https://t.me/BetaTester91' target='_blank'>@BetaTester91</a>.",
    returns:"Rückgabe und Reklamation: siehe <a href='legal/returns-and-complaints.html'>Versand & Rückgabe</a>.",
    fallback:"Dazu habe ich keine sichere Antwort — fragen Sie nach Produkt, Preis, Versand, Zahlung oder APK. Oder kontaktieren Sie uns: <a href='https://t.me/BetaTester91' target='_blank'>@BetaTester91</a>."
  },
  en:{
    greet:"Hello! I am the RECYKTRONIX AI assistant. Ask me about products, prices, shipping and payment.",
    bye:"Have a nice day! Come back anytime.",
    products:"Our categories: "+categories.map(c=>c.name).join(", ")+". Click a category on the left to see products.",
    payment:"We accept cryptocurrency payments only: BTC, ETH/EVM, SOL, TRX (USDT TRC20), LTC and DOGE.",
    shipping:"We ship across the European Union. Shipping cost and time are given at checkout — see Shipping & Returns for details.",
    apk:"RECYKTRONIX AI apps for Android: <a href='apki.html'>download APK</a>.",
    contact:"Contact: email recyktronix@gmail.com or Telegram <a href='https://t.me/BetaTester91' target='_blank'>@BetaTester91</a>.",
    returns:"Returns and complaints: see <a href='legal/returns-and-complaints.html'>Shipping & Returns</a>.",
    fallback:"I'm not sure about that — ask about a product, price, shipping, payment or APK. Or reach our team: <a href='https://t.me/BetaTester91' target='_blank'>@BetaTester91</a>."
  }
};
function aiStrings(){return aiChatStrings[currentLang]||aiChatStrings.en;}
function aiReply(raw){
  const s=aiStrings(), q=raw.toLowerCase();
  const words=q.split(/[^a-ząćęłńóśźż0-9]+/i).filter(w=>w.length>2);
  // powitanie / pozdrowienie
  if(/^(cześć|czesc|hej|hello|hi|hallo|witaj|dzień dobry|dzien dobry|guten tag|good (morning|day|evening))\b/.test(q))return s.greet;
  if(/(dziękuj|dziekuj|thanks|thank you|danke|bedankt|спасибо)/.test(q))return s.bye;
  // kontakt
  if(/(kontakt|contact|telegram|e-?mail|support|wsparcie|hilfe)/.test(q))return s.contact;
  // dostawa
  if(/(dostaw|wysył|wysyl|ship|liefer|verzend|отправк)/.test(q))return s.shipping;
  // płatność
  if(/(płat|plat|pay|zahlung|betaal|оплат)/.test(q))return s.payment;
  // zwroty
  if(/(zwrot|reklamac|return|rückgabe|возврат)/.test(q))return s.returns;
  // apk / aplikacje
  if(/(apk|aplikac|android|app\b|bot)/.test(q))return s.apk;
  // szukaj produktu po słowach kluczowych
  const hits=products.filter(p=>{
    const hay=(p.name+" "+(p.description||"")).toLowerCase();
    return words.some(w=>hay.includes(w));
  });
  if(hits.length){
    const list=hits.slice(0,5).map(p=>`• <strong>${p.name}</strong> — ${formatPrice(p.price)}`).join("<br>");
    return (currentLang==="pl"?"Znalazłem:":currentLang==="de"?"Ich habe gefunden:":"I found:")+"<br>"+list+"<br><a href='#products'>"+(currentLang==="pl"?"Zobacz w ofercie":"Angebot ansehen" )+"</a>";
  }
  // ogólne pytanie o ofertę/kategorie
  if(/(produkt|ofert|kategor| assortment|produkt|ware|products|товар)/.test(q))return s.products;
  return s.fallback;
}
const aiChatOpenBtn=document.getElementById("openAiChat");
if(aiChatOpenBtn)aiChatOpenBtn.addEventListener("click",()=>{
  document.getElementById("aiChatModal").style.display="flex";
});
document.getElementById("sendAiMessage").addEventListener("click",()=>{
  const input=document.getElementById("aiChatInput");
  const message=input.value.trim();
  if(!message)return;
  const messages=document.getElementById("aiChatMessages");
  const userMsg=document.createElement("div");
  userMsg.className="user-message";
  userMsg.textContent=message;
  messages.appendChild(userMsg);
  input.value="";
  messages.scrollTop=messages.scrollHeight;
  const chatUrl=window.SUPABASE_CONFIG&&window.SUPABASE_CONFIG.chatUrl;
  let history=[];try{history=JSON.parse(localStorage.getItem("recyktronix-viewed")||"[]").slice(-8);}catch(_){}const payload={message,lang:currentLang,history,products:products.map(p=>({name:p.name,price:p.price,category:p.category,condition:p.condition}))};
  (async()=>{
    let html=null;
    if(chatUrl){
      try{
        const resp=await fetch(chatUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
        const data=await resp.json();
        if(resp.ok&&data.reply)html=data.reply;
      }catch(_){/* fallback do regułek */}
    }
    if(!html)html=aiReply(message);
    const aiMsg=document.createElement("div");
    aiMsg.className="ai-message";
    aiMsg.innerHTML=html;
    messages.appendChild(aiMsg);
    messages.scrollTop=messages.scrollHeight;
  })();
});

document.getElementById("aiChatInput").addEventListener("keypress",(e)=>{
  if(e.key==="Enter")document.getElementById("sendAiMessage").click();
});

// --- Copy buttons dla danych płatniczych ---
const copyText=txt=>{
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(()=>showToast(t('copiedOk'))).catch(()=>showToast(t('copiedFail')));
  }else{
    const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");showToast(t('copiedOk'));}catch(_){showToast(t('copiedFail'));}
    ta.remove();
  }
};
document.querySelectorAll(".payment-info:not(#blikCode)").forEach(el=>{
  const btn=document.createElement("button");
  btn.className="copy-btn";btn.type="button";
  btn.setAttribute("data-i18n","copyBtn");btn.textContent=t("copyBtn");
  btn.addEventListener("click",()=>{
    const src=el.querySelector(".pay-val")||el.firstChild;
    copyText((src.textContent||"").trim());
  });
  el.appendChild(btn);
});

// --- BLIK: ukryj/pokaż kod ---
const blikToggle=document.getElementById("blikToggle");
const blikCode=document.getElementById("blikCode");
if(blikToggle&&blikCode){
  const setBlikLabel=()=>{blikToggle.textContent=t(blikCode.style.display==="none"?"payShowBlik":"payHideBlik");};
  blikToggle.addEventListener("click",()=>{
    const show=blikCode.style.display==="none";
    blikCode.style.display=show?"":"none";
    let cb=document.getElementById("blikCopy");
    if(show&&!cb){
      cb=document.createElement("button");
      cb.id="blikCopy";cb.className="copy-btn";cb.type="button";
      cb.setAttribute("data-i18n","copyBtn");cb.textContent=t("copyBtn");
      cb.addEventListener("click",()=>{
        const num=document.getElementById("blikNum");
        copyText(num?num.textContent.trim():"786881698");
      });
      blikCode.insertAdjacentElement("afterend",cb);
    }
    if(cb)cb.style.display=show?"":"none";
    setBlikLabel();
  });
  setBlikLabel();
}

// --- Condition tabs (Nowe / Używane) ---
document.querySelectorAll("#conditionTabs .cond-tab").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const wasActive=btn.classList.contains("active");
    document.querySelectorAll("#conditionTabs .cond-tab").forEach(b=>b.classList.remove("active"));
    conditionFilter=wasActive?"all":btn.dataset.cond;
    if(!wasActive)btn.classList.add("active");
    renderProducts();
  });
});

// --- Newsletter ---
(function(){
  const form=document.getElementById("newsletterForm");
  if(!form)return;
  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const input=document.getElementById("newsletterEmail");
    const msg=document.getElementById("newsletterMsg");
    const email=(input.value||"").trim().toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.textContent=t("newsBad");msg.style.color="#ff7b7b";return;}
    let list=[];
    try{list=JSON.parse(localStorage.getItem("recyktronix-newsletter")||"[]");}catch(_){}
    if(list.some(x=>x.email===email)){msg.textContent=t("newsDup");msg.style.color="var(--muted)";return;}
    list.push({email,ts:new Date().toISOString()});
    localStorage.setItem("recyktronix-newsletter",JSON.stringify(list));
    input.value="";
    msg.textContent=t("newsOk");
    msg.style.color="#4ade80";
  });
})();

// --- Nawigacja: aktywny link przy scrollowaniu + Nowości = filtr "Nowe" ---
(function(){
  const navLinks=[...document.querySelectorAll(".navigation a")];
  const spyMap=[
    ["#top","#top"],["#products","#products"],["#newArrivals","#newArrivals"],
    ["#promotions","#promotions"],["#ai","#ai"],["#contact","#contact"]
  ];
  function setActive(href){
    navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")===href));
  }
  // Klik: aktywny od razu; link "Nowości" włącza filtr nowych produktów.
  navLinks.forEach(a=>a.addEventListener("click",()=>{
    const cond=a.dataset.cond;
    if(cond){
      const tab=document.querySelector(`#conditionTabs .cond-tab[data-cond="${cond}"]`);
      if(tab)tab.click();
    }
    setActive(a.getAttribute("href"));
  }));
  // Scroll-spy: podświetl link aktualnej sekcji.
  const sections=spyMap.map(([href,sel])=>({href,el:document.querySelector(sel)})).filter(x=>x.el);
  if("IntersectionObserver" in window&&sections.length){
    const visible=new Map();
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{en.isIntersecting?visible.set(en.target,en):visible.delete(en.target);});
      if(!visible.size)return;
      let best=null,bestTop=Infinity;
      visible.forEach(en=>{
        const r=en.boundingClientRect;
        if(r.top<bestTop){bestTop=r.top;best=en.target;}
      });
      const hit=sections.find(s=>s.el===best);
      if(hit)setActive(hit.href);
    },{rootMargin:"-120px 0px -55% 0px",threshold:0});
    sections.forEach(s=>io.observe(s.el));
  }else{
    window.addEventListener("scroll",()=>{
      let current="#top";
      sections.forEach(s=>{if(s.el.getBoundingClientRect().top<160)current=s.href;});
      setActive(current);
    },{passive:true});
  }
  setActive("#top");
})();
// --- INIT na koncu: render w try/catch, bledy widoczne na ekranie ---
try{updateLanguage();renderProducts();applySettings();}catch(e){console.error(e);try{showToast("Blad skryptu: "+(e&&e.message?e.message:e));}catch(_){}}
window.addEventListener("error",ev=>{try{showToast("Blad: "+(ev.message||"nieznany"));}catch(_){}});
