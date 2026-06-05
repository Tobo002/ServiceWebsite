export const SORT_OPTIONS = {
  nameAsc: 'name-asc',
  nameDesc: 'name-desc',
  locationAsc: 'location-asc',
  priceAsc: 'price-asc',
  priceDesc: 'price-desc',
};

function compareByName(a, b) {
  return a.name.localeCompare(b.name);
}

export function sortDjs(djList, sortKey) {
  const sorted = [...djList];

  switch (sortKey) {
    case SORT_OPTIONS.nameAsc:
      return sorted.sort((a, b) => compareByName(a, b));
    case SORT_OPTIONS.nameDesc:
      return sorted.sort((a, b) => compareByName(b, a));
    case SORT_OPTIONS.locationAsc:
      return sorted.sort((a, b) => {
        const locationCompare = a.location.localeCompare(b.location);
        return locationCompare !== 0 ? locationCompare : compareByName(a, b);
      });
    case SORT_OPTIONS.priceAsc:
      return sorted.sort((a, b) => {
        if (a.hourlyRate !== b.hourlyRate) {
          return a.hourlyRate - b.hourlyRate;
        }
        return compareByName(a, b);
      });
    case SORT_OPTIONS.priceDesc:
      return sorted.sort((a, b) => {
        if (a.hourlyRate !== b.hourlyRate) {
          return b.hourlyRate - a.hourlyRate;
        }
        return compareByName(a, b);
      });
    default:
      return sorted.sort((a, b) => compareByName(a, b));
  }
}
