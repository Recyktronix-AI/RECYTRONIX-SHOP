// RECYKTRONIX — dane produktów (1:1 z publicznego sklepu Wix)
const WIX_PRODUCTS = [
  {
    id: 1,
    slug: "organizer-kabli-pro",
    name: "Organizer Kabli Pro",
    price: 45,
    image: "assets/wix/product-1.jpg",
    description: "Elegancki i funkcjonalny system zarządzania okablowaniem, który pozwala utrzymać porządek w każdym stanowisku technologicznym. Wykonany z trwałego silikonu, chroni kable przed uszkodzeniami fizycznymi.",
    category: "accessories",
    condition: "new",
    stock: 25,
    cats: ["Akcesoria"],
    options: [
      { label: "Liczba Otworów *", values: ["3 sloty", "5 slotów"] },
      { label: "Wykończenie *", values: ["Matowy Czarny", "Satynowy Szary", "Błyszczący Biały"] }
    ]
  },
  {
    id: 2,
    slug: "klawiatura-mechaniczna-slim",
    name: "Klawiatura Mechaniczna Slim",
    price: 320,
    image: "assets/wix/product-2.jpg",
    description: "Ultra-płaska klawiatura mechaniczna z cichymi przełącznikami, zaprojektowana dla programistów i copywriterów. Posiada podświetlenie typu ambient oraz solidną, aluminiową obudowę, która pasuje do nowoczesnego stanowiska pracy.",
    category: "electronics",
    condition: "new",
    stock: 12,
    cats: ["Urządzenia", "Akcesoria"]
  },
  {
    id: 3,
    slug: "podkladka-neon-glow",
    name: "Podkładka Neon Glow",
    price: 85,
    image: "assets/wix/product-3.jpg",
    description: "Wielkoformatowa podkładka pod mysz z subtelnym, neonowym podświetleniem krawędzi, które nadaje biurku nowoczesny i profesjonalny wygląd. Antypoślizgowa podstawa zapewnia stabilność podczas intensywnej pracy przy komputerze.",
    category: "accessories",
    condition: "new",
    stock: 30,
    cats: ["Akcesoria"]
  },
  {
    id: 4,
    slug: "translator-live-pro",
    name: "Translator Live Pro",
    price: 99,
    image: "assets/wix/product-4.jpg",
    description: "Mobilne narzędzie translatorskie w czasie rzeczywistym, wykorzystujące technologie uczenia maszynowego do płynnego tłumaczenia rozmów grupowych, dedykowane dla użytkowników biznesowych podróżujących po całym świecie.",
    category: "apps",
    condition: "new",
    stock: 100,
    cats: ["Aplikacje", "Urządzenia"]
  },
  {
    id: 5,
    slug: "firmware-unlock-tool",
    name: "Firmware Unlock Tool",
    price: 150,
    image: "assets/wix/product-5.jpg",
    description: "Narzędzie programowe przeznaczone do odblokowywania zabezpieczeń w starszych urządzeniach elektronicznych, umożliwiając ich ponowną użyteczność. Aplikacja jest intuicyjna i wspiera szeroką gamę popularnych modeli sprzętowych.",
    category: "apps",
    condition: "new",
    stock: 100,
    cats: ["Aplikacje"]
  },
  {
    id: 6,
    slug: "shadow-ai-engine",
    name: "Shadow AI Engine",
    price: 299,
    image: "assets/wix/product-6.jpg",
    description: "Zaawansowane oprogramowanie oparte na sztucznej inteligencji, zaprojektowane do automatyzacji skomplikowanych procesów danych w firmie. Algorytmy modelu są stale uczone w celu poprawy precyzji odpowiedzi i analizy kontekstowej.",
    category: "apps",
    condition: "new",
    stock: 100,
    cats: ["Aplikacje"]
  },
  {
    id: 7,
    slug: "tablet-graficzny-premium",
    name: "Tablet Graficzny Premium",
    price: 450,
    image: "assets/wix/product-7.jpg",
    description: "Elegancki tablet o wysokiej responsywności, stworzony dla twórców cyfrowych i projektantów aplikacji. Posiada precyzyjny rysik z wieloma poziomami nacisku, co zapewnia intuicyjne sterowanie i szybką pracę w oprogramowaniu kreatywnym.",
    category: "electronics",
    condition: "new",
    stock: 8,
    cats: ["Urządzenia", "Akcesoria"]
  },
  {
    id: 8,
    slug: "stacja-robocza-mini",
    name: "Stacja Robocza Mini",
    price: 750,
    image: "assets/wix/product-8.jpg",
    description: "Kompaktowy komputer stacjonarny o wysokiej wydajności, zamknięty w nowoczesnej, smukłej obudowie. Urządzenie zoptymalizowane pod kątem efektywności energetycznej oraz długotrwałej pracy przy projektach programistycznych i graficznych.",
    category: "computers",
    condition: "new",
    stock: 6,
    cats: ["Urządzenia"]
  },
  {
    id: 9,
    slug: "odswiezony-laptop-biznesowy",
    name: "Odświeżony Laptop Biznesowy",
    price: 899,
    image: "assets/wix/product-9.jpg",
    description: "Profesjonalny laptop z odnowionej serii biznesowej, charakteryzujący się wydajnym procesorem oraz szybkim dyskiem SSD. Idealny do pracy biurowej i zadań wymagających płynności, obudowa w kolorze głębokiej czerni z matową matrycą.",
    category: "computers",
    condition: "used",
    stock: 4,
    cats: ["Urządzenia"]
  }
];

// Globalna tablica zgodna z auth.js / listingami
const products = WIX_PRODUCTS;
window.WIX_PRODUCTS = WIX_PRODUCTS;
window.products = WIX_PRODUCTS;
