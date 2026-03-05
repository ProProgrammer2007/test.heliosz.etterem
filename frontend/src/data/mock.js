// Mock data for Héliosz Gyorsétterem

export const restaurantInfo = {
  name: "Héliosz Gyorsétterem",
  tagline: "Friss, gyors és ellenállhatatlan street food Balatonmáriafürdőn",
  rating: 4.2,
  reviewCount: 341,
  priceRange: "2000–4000 Ft / fő",
  address: {
    street: "Hullám u. 218",
    city: "Balatonmáriafürdő",
    postal: "8647",
    country: "Magyarország"
  },
  phone: "+36 30 123 4567",
  openingHours: "Minden nap nyitva – Zárás: 22:00",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2738.8!2d17.8!3d46.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDQ4JzAwLjAiTiAxN8KwNDgnMDAuMCJF!5e0!3m2!1shu!2shu!4v1234567890"
};

export const menuItems = [
  {
    id: 1,
    name: "Gyros",
    description: "Frissen sült, ropogós gyros húsok, friss zöldségekkel és házi szószokkal",
    price: "2500 Ft",
    image: "https://images.unsplash.com/photo-1734974121561-11aee7d3cebd",
    category: "Főételek"
  },
  {
    id: 2,
    name: "Gyrosos Lángos",
    description: "Aranybarna lángos gyros hússal, sajttal és tejföllel",
    price: "3200 Ft",
    image: "https://images.pexels.com/photos/35386137/pexels-photo-35386137.jpeg",
    category: "Különlegességek"
  },
  {
    id: 3,
    name: "Lángos",
    description: "Hagyományos magyar lángos, tejföllel és sajttal",
    price: "1800 Ft",
    image: "https://images.pexels.com/photos/17991832/pexels-photo-17991832.jpeg",
    category: "Főételek"
  },
  {
    id: 4,
    name: "Friss Limonádé",
    description: "Házi készítésű citromos limonádé, mentával",
    price: "800 Ft",
    image: "https://images.unsplash.com/photo-1665582295782-eecc2e25b74f",
    category: "Italok"
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1638865326802-e5ca82e037f3",
    category: "Ételek",
    alt: "Gyros tál"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1639386260043-cd2cf07fc13d",
    category: "Menü",
    alt: "Mediterrán ételválaszték"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1591728534642-b68f534bfee5",
    category: "Étterem",
    alt: "Terasz"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1643856557143-09189e523fd6",
    category: "Hangulat",
    alt: "Kültéri étkezőrész"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1644348178247-bd7202770dc9",
    category: "Italok",
    alt: "Friss italok"
  },
  {
    id: 6,
    url: "https://images.pexels.com/photos/17991832/pexels-photo-17991832.jpeg",
    category: "Ételek",
    alt: "Lángos"
  }
];

export const reviews = [
  {
    id: 1,
    author: "Kovács Anna",
    rating: 5,
    date: "2024. november",
    text: "Fantasztikus gyros! Friss alapanyagok, gyors kiszolgálás. Mindenképpen ajánlom!",
    avatar: "KA"
  },
  {
    id: 2,
    author: "Nagy Péter",
    rating: 4,
    date: "2024. október",
    text: "Kiváló lángos, nagy adagok. A gyrosos lángos különleges és nagyon finom!",
    avatar: "NP"
  },
  {
    id: 3,
    author: "Szabó Eszter",
    rating: 4,
    date: "2024. szeptember",
    text: "Jó ár-érték arány, kellemes környezet. Nyáron a terasz nagyon hangulatos.",
    avatar: "SE"
  },
  {
    id: 4,
    author: "Horváth Márton",
    rating: 5,
    date: "2024. augusztus",
    text: "A legjobb gyros a Balaton környékén! Mindig ide térünk be, ha arrafelé járunk.",
    avatar: "HM"
  }
];

export const highlights = [
  {
    icon: "UtensilsCrossed",
    title: "Helyben fogyasztás",
    description: "Kényelmes étkezőrész klimatizálva"
  },
  {
    icon: "ChefHat",
    title: "Kifőzde",
    description: "Elvitelre is rendelhető minden étel"
  },
  {
    icon: "Clock",
    title: "Gyors kiszolgálás",
    description: "Friss ételek rövid várakozási idővel"
  }
];
