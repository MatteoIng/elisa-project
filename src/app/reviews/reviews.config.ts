/**
 * URL a cui inviare le recensioni (POST, JSON).
 * Lascialo vuoto finché non hai l'URL: il form mostrerà un avviso.
 *
 * Body inviato: { name, rating, text, category }   category = 'unghie' | 'borse' | 'decorazioni'
 *
 * Per mostrare le recensioni viene fatta una GET allo stesso URL con
 * ?category=unghie|borse|decorazioni (oppure senza parametro nella home) che deve
 * rispondere con un array JSON: [{ name, rating, text, category, date? }]
 * Se vuoi un URL diverso per la lettura, imposta REVIEWS_LIST_URL.
 */
export const REVIEWS_URL = '';
export const REVIEWS_LIST_URL = REVIEWS_URL;
