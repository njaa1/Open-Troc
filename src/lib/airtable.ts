import { PRODUCTS as FALLBACK_PRODUCTS } from './data';

export type Product = {
  id: number | string;
  category: string;
  name: string;
  price: number;
  condition: string;
  image: string;
  badge: string | null;
};

// Domaines autorisés pour les images Airtable
const ALLOWED_IMAGE_HOSTS = [
  'v5.airtableusercontent.com',
  'dl.airtable.com',
  'images.unsplash.com',
];

function isAllowedImageUrl(url: string): boolean {
  try {
    const { hostname, protocol } = new URL(url);
    return protocol === 'https:' && ALLOWED_IMAGE_HOSTS.some((h) => hostname.endsWith(h));
  } catch {
    return false;
  }
}

// Sanitize une chaîne : retire les balises HTML, limite la longueur
function sanitizeString(value: unknown, maxLength = 200): string {
  if (typeof value !== 'string') return '';
  return value.replace(/<[^>]*>/g, '').trim().slice(0, maxLength);
}

function normalizeCategory(cat: string): string {
  const c = (cat || '').toLowerCase().trim();
  if (c.includes('meuble')) return 'meubles';
  if (c.includes('déco') || c.includes('deco')) return 'decoration';
  if (c.includes('électro') || c.includes('electro')) return 'electromenager';
  if (c.includes('antiq')) return 'antiquites';
  return 'divers';
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=450&fit=crop';
const FETCH_TIMEOUT_MS = 8000;

export async function getProducts(): Promise<Product[]> {
  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Produits';

  if (!token || !baseId) {
    return FALLBACK_PRODUCTS as Product[];
  }

  // Valide le format du token (commence par "pat")
  if (!token.startsWith('pat') || token.length < 20) {
    console.error('AIRTABLE_TOKEN format invalide');
    return FALLBACK_PRODUCTS as Product[];
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const url = `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(
      tableName
    )}?filterByFormula=${encodeURIComponent('AND({Disponible}=1, {Vendu}!=1)')}&maxRecords=200`;

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent': 'OpenTroc/1.0',
      },
      signal: controller.signal,
      next: { revalidate: 60 },
    });

    clearTimeout(timeout);

    if (!res.ok) {
      // Ne pas logger le token ni les détails sensibles
      console.error(`Airtable error: HTTP ${res.status}`);
      return FALLBACK_PRODUCTS as Product[];
    }

    const data = await res.json();

    if (!Array.isArray(data.records)) {
      console.error('Airtable: réponse inattendue');
      return FALLBACK_PRODUCTS as Product[];
    }

    const products: Product[] = data.records
      .filter((rec: unknown) => rec && typeof rec === 'object')
      .map((rec: any) => {
        const f = rec.fields || {};

        // Valide et sanitize chaque champ
        const rawPhoto = Array.isArray(f.Photo) && f.Photo[0]?.url ? f.Photo[0].url : '';
        const imageUrl = isAllowedImageUrl(rawPhoto) ? rawPhoto : FALLBACK_IMAGE;

        const price = Number(f.Prix);
        const safePrice = Number.isFinite(price) && price >= 0 && price < 1_000_000 ? price : 0;

        return {
          id: sanitizeString(rec.id, 50) || String(Math.random()),
          name: sanitizeString(f.Nom, 120) || 'Sans nom',
          price: safePrice,
          category: normalizeCategory(sanitizeString(f.Categorie || f['Catégorie'], 60)),
          condition: sanitizeString(f.Etat || f['État'], 60) || 'Bon état',
          image: imageUrl,
          badge: f.Badge ? sanitizeString(f.Badge, 40) : null,
        };
      });

    return products.length > 0 ? products : (FALLBACK_PRODUCTS as Product[]);
  } catch (err: unknown) {
    clearTimeout(timeout);
    if (err instanceof Error && err.name === 'AbortError') {
      console.error('Airtable: timeout après', FETCH_TIMEOUT_MS, 'ms');
    } else {
      console.error('Airtable fetch failed');
    }
    return FALLBACK_PRODUCTS as Product[];
  }
}
