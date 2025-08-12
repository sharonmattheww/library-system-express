const apiUrl = '/api/books';

// Show loading state
function showLoading(show) {
  const loading = document.getElementById('loading');
  const container = document.getElementById('booksContainer');
  
  if (show) {
    loading.classList.remove('hidden');
    container.classList.add('hidden');
  } else {
    loading.classList.add('hidden');
    container.classList.remove('hidden');
  }
}

// Show error message
function showError(message) {
  const errorDiv = document.getElementById('errorMessage');
  const errorText = document.getElementById('errorText');
  errorText.textContent = message;
  errorDiv.classList.remove('hidden');
}

// Hide error message
function hideError() {
  document.getElementById('errorMessage').classList.add('hidden');
}

// Fetch books from API
async function fetchBooks(params = '') {
  try {
    showLoading(true);
    hideError();
    
    console.log('Fetching books with params:', params);
    const response = await fetch(apiUrl + params);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const books = await response.json();
    console.log('Received books:', books);
    return books;
  } catch (error) {
    console.error('Error fetching books:', error);
    showError('Failed to load books. Please check if the server is running.');
    return [];
  } finally {
    showLoading(false);
  }
}

// Create book card HTML
function createBookCard(book) {
  const publishedYear = new Date(book.publishedDate).getFullYear();
  
  return `
    <div class="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 p-6">
      <h2 class="text-xl font-bold mb-3 text-gray-900">${book.title}</h2>
      
      <div class="space-y-2 mb-4">
        <p class="text-gray-600">
          <i class="fas fa-user mr-2 text-blue-500"></i>
          <strong>Author:</strong> ${book.author}
        </p>
        <p class="text-gray-600">
          <i class="fas fa-tag mr-2 text-green-500"></i>
          <strong>Genre:</strong> ${book.genre}
        </p>
        <p class="text-gray-600">
          <i class="fas fa-calendar mr-2 text-purple-500"></i>
          <strong>Published:</strong> ${publishedYear}
        </p>
        <p class="text-gray-600">
          <i class="fas fa-barcode mr-2 text-orange-500"></i>
          <strong>ISBN:</strong> ${book.isbn}
        </p>
      </div>
      
      <div class="bg-gray-50 p-3 rounded-md">
        <p class="text-sm text-gray-700 leading-relaxed">${book.summary}</p>
      </div>
    </div>
  `;
}

// Render books to the page
async function renderBooks(params = '') {
  const books = await fetchBooks(params);
  const container = document.getElementById('booksContainer');
  const noBooksFound = document.getElementById('noBooksFound');
  const booksCount = document.getElementById('booksCount');
  
  if (books.length === 0) {
    container.classList.add('hidden');
    noBooksFound.classList.remove('hidden');
    booksCount.textContent = '';
  } else {
    container.classList.remove('hidden');
    noBooksFound.classList.add('hidden');
    container.innerHTML = books.map(createBookCard).join('');
    booksCount.textContent = `Found ${books.length} book${books.length !== 1 ? 's' : ''}`;
  }
  
  // Only populate filters on initial load
  if (!params) {
    populateFilters(books);
  }
}

// Populate filter dropdowns
function populateFilters(books) {
  const genres = [...new Set(books.map(b => b.genre))].sort();
  const authors = [...new Set(books.map(b => b.author))].sort();
  
  const genreFilter = document.getElementById('genreFilter');
  const authorFilter = document.getElementById('authorFilter');
  
  genreFilter.innerHTML = '<option value="">All Genres</option>' + 
    genres.map(g => `<option value="${g}">${g}</option>`).join('');
  
  authorFilter.innerHTML = '<option value="">All Authors</option>' + 
    authors.map(a => `<option value="${a}">${a}</option>`).join('');
}

// Apply filters
function applyFilters() {
  const search = document.getElementById('searchInput').value.trim();
  const genre = document.getElementById('genreFilter').value;
  const author = document.getElementById('authorFilter').value;
  
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (genre) params.append('genre', genre);
  if (author) params.append('author', author);
  
  const queryString = params.toString();
  console.log('Applying filters:', queryString);
  
  renderBooks(queryString ? '?' + queryString : '');
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Apply filters button
  document.getElementById('applyFilters').addEventListener('click', applyFilters);
  
  // Enter key in search input
  document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      applyFilters();
    }
  });
  
  // Initial load
  renderBooks();
});