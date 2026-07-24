// Comprehensive list of major global cities for spelling correction and autocomplete
export const CITIES_DATABASE = [
  'Amsterdam', 'Athens', 'Atlanta', 'Auckland', 'Bangkok', 'Barcelona', 'Beijing', 
  'Belfast', 'Belgrade', 'Berlin', 'Bern', 'Bogota', 'Boston', 'Brussels', 'Bucharest', 
  'Budapest', 'Buenos Aires', 'Cairo', 'Cape Town', 'Chicago', 'Colombo', 'Copenhagen', 
  'Dallas', 'Delhi', 'Denver', 'Dhaka', 'Doha', 'Dublin', 'Dubai', 'Edinburgh', 
  'Frankfurt', 'Geneva', 'Guangzhou', 'Hanoi', 'Helsinki', 'Ho Chi Minh City', 'Hong Kong', 
  'Houston', 'Hyderabad', 'Istanbul', 'Jakarta', 'Jerusalem', 'Johannesburg', 'Kabul', 
  'Karachi', 'Kathmandu', 'Kiev', 'Kuala Lumpur', 'Kuwait City', 'Lagos', 'Lahore', 
  'Las Vegas', 'Lima', 'Lisbon', 'Liverpool', 'London', 'Los Angeles', 'Luxembourg', 
  'Madrid', 'Manila', 'Melbourne', 'Mexico City', 'Miami', 'Milan', 'Montreal', 
  'Moscow', 'Mumbai', 'Munich', 'Nairobi', 'New Delhi', 'New York', 'Oslo', 'Ottawa', 
  'Paris', 'Philadelphia', 'Prague', 'Reykjavik', 'Rio de Janeiro', 'Riyadh', 'Rome', 
  'San Francisco', 'Santiago', 'Sao Paulo', 'Seattle', 'Seoul', 'Shanghai', 'Shenzhen', 
  'Singapore', 'Sofia', 'Stockholm', 'Sydney', 'Taipei', 'Tashkent', 'Tehran', 'Tel Aviv', 
  'Tokyo', 'Toronto', 'Valencia', 'Vancouver', 'Venice', 'Vienna', 'Warsaw', 'Washington', 
  'Wellington', 'Zagreb', 'Zurich'
];

/**
 * Compute the Levenshtein Distance between two strings.
 * Represents the minimum number of single-character edits (insertions, deletions, substitutions).
 */
export function getLevenshteinDistance(a, b) {
  const str1 = a.toLowerCase().trim();
  const str2 = b.toLowerCase().trim();

  const matrix = Array.from({ length: str1.length + 1 }, () =>
    Array(str2.length + 1).fill(0)
  );

  for (let i = 0; i <= str1.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= str2.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= str1.length; i++) {
    for (let j = 1; j <= str2.length; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,      // Deletion
        matrix[i][j - 1] + 1,      // Insertion
        matrix[i - 1][j - 1] + cost // Substitution
      );
    }
  }

  return matrix[str1.length][str2.length];
}

/**
 * Find closest city suggestion for a misspelled query.
 */
export function findClosestCity(input) {
  if (!input || input.trim().length < 2) return null;
  const cleanInput = input.trim().toLowerCase();

  let closestCity = null;
  let minDistance = Infinity;

  for (const city of CITIES_DATABASE) {
    const cityLower = city.toLowerCase();

    // Exact match ignores case
    if (cityLower === cleanInput) {
      return null;
    }

    const distance = getLevenshteinDistance(cleanInput, cityLower);

    // Max allowed distance depends on query length (e.g. 1 edit for short words, 3 for long)
    const maxAllowedDistance = cleanInput.length <= 4 ? 1 : cleanInput.length <= 7 ? 2 : 3;

    if (distance < minDistance && distance <= maxAllowedDistance) {
      minDistance = distance;
      closestCity = city;
    }
  }

  return closestCity;
}

/**
 * Get autocomplete suggestions matching typed query.
 */
export function getAutocompleteSuggestions(input, limit = 5) {
  if (!input || input.trim().length < 1) return [];
  const cleanInput = input.trim().toLowerCase();

  const startsWithMatches = CITIES_DATABASE.filter((city) =>
    city.toLowerCase().startsWith(cleanInput)
  );

  const includesMatches = CITIES_DATABASE.filter(
    (city) =>
      !city.toLowerCase().startsWith(cleanInput) &&
      city.toLowerCase().includes(cleanInput)
  );

  return [...startsWithMatches, ...includesMatches].slice(0, limit);
}
