// Поиск по тексту в полях title, artist, description
const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings;
    return paintings.filter(painting => painting.title.toLowerCase().includes(searchTerm) || painting.artist.toLowerCase().includes(searchTerm) || painting.description.toLowerCase().includes(searchTerm));
};

const applyFilters = (paintings, filters) => {
  let filtered = [...paintings];
  
  // Существующий фильтр по жанру
  if (filters.genre) {
    const genreTerm = filters.genre.toLowerCase();
    filtered = filtered.filter(painting => 
      painting.genre.some(g => g.toLowerCase().includes(genreTerm))
    );
  }
  
  // ДОБАВЬТЕ ЭТИ ФИЛЬТРЫ:
  
  // По художнику
  if (filters.artist) {
    const artistTerm = filters.artist.toLowerCase();
    filtered = filtered.filter(painting => 
      painting.artist.toLowerCase().includes(artistTerm)
    );
  }
  
  // По минимальному году
  if (filters.minYear) {
    const minYear = parseInt(filters.minYear);
    filtered = filtered.filter(painting => painting.year >= minYear);
  }
  
  // По максимальному году
  if (filters.maxYear) {
    const maxYear = parseInt(filters.maxYear);
    filtered = filtered.filter(painting => painting.year <= maxYear);
  }
  
  // По минимальной цене
  if (filters.minPrice) {
    const minPrice = parseInt(filters.minPrice);
    filtered = filtered.filter(painting => painting.price >= minPrice);
  }
  
  // По максимальной цене
  if (filters.maxPrice) {
    const maxPrice = parseInt(filters.maxPrice);
    filtered = filtered.filter(painting => painting.price <= maxPrice);
  }
  
  // По статусу featured
  if (filters.featured) {
    const isFeatured = filters.featured === 'true';
    filtered = filtered.filter(painting => painting.isFeatured === isFeatured);
  }
  
  return filtered;
};

const applySorting = (paintings, sortBy = 'id', sortOrder = 'asc') => {
  const sorted = [...paintings];
  
  sorted.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Для вложенных полей (например, dimensions.width)
    if (sortBy.includes('.')) {
      const keys = sortBy.split('.');
      aValue = keys.reduce((obj, key) => obj[key], a);
      bValue = keys.reduce((obj, key) => obj[key], b);
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });
  
  return sorted;
};

// Применение пагинации
const applyPagination = (paintings, page, limit) => {
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
  
    return {
        data: paintings.slice(startIndex, endIndex), // Выборка данных для текущей страницы
        pagination: {
            currentPage: pageNum,
            totalPages: Math.ceil(paintings.length / limitNum),
            itemsPerPage: limitNum,
            totalItems: paintings.length,
            hasNextPage: pageNum < Math.ceil(paintings.length / limitNum),
            hasPrevPage: pageNum > 1
        }
    };
};

module.exports = {
    applySearch,
    applyFilters,
    applyPagination,
    applySorting
};