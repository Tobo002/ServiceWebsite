export function filterDjs(djList, criteria) {
  const location = criteria.location?.trim().toLowerCase() ?? '';
  const selectedGenres = criteria.genres ?? [];

  if (!location || selectedGenres.length === 0) {
    return [];
  }

  return djList.filter((dj) => {
    const djLocation = dj.location.toLowerCase();
    const locationMatch =
      djLocation.includes(location) || location.includes(djLocation);
    const genreMatch = dj.genres.some((genre) => selectedGenres.includes(genre));
    return locationMatch && genreMatch;
  });
}
