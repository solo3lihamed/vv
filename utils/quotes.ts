// utils/quotes.ts
import quotesData from "../data/quotes.json";

export interface Quote {
  id: number;
  quote: string;
  author: string;
  category: string;
}

export const getQuotes = (): Quote[] => {
  return quotesData as Quote[];
};

export const getRandomQuote = (): Quote => {
  const quotes = getQuotes();
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
};

export const getQuoteById = (id: number): Quote | undefined => {
  const quotes = getQuotes();
  return quotes.find(quote => quote.id === id);
};

// Get today's quote based on the date
export const getTodaysQuote = (): Quote => {
  const quotes = getQuotes();
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const index = dayOfYear % quotes.length;
  return quotes[index];
};