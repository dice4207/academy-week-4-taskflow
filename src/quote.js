export async function loadQuote(fetchImpl = fetch) {
  const response = await fetchImpl('https://dummyjson.com/quotes/random');
  if (!response.ok) throw new Error('Quote request failed.');

  const { quote, author } = await response.json();
  if (typeof quote !== 'string' || !quote.trim() || typeof author !== 'string' || !author.trim()) {
    throw new Error('Quote response was incomplete.');
  }
  return { quote, author };
}
