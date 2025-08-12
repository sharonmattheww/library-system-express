const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Sample books data (inline for now)
const books = [
  {
    uuid: "1",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    publishedDate: "1960-07-11",
    isbn: "978-0-06-112008-4",
    summary: "A novel about serious issues of rape and racial inequality told through the eyes of Scout Finch."
  },
  {
    uuid: "2",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    publishedDate: "1949-06-08",
    isbn: "978-0-452-28423-4",
    summary: "A story set in a totalitarian society under constant surveillance by Big Brother."
  },
  {
    uuid: "3",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    publishedDate: "1813-01-28",
    isbn: "978-0-14-143951-8",
    summary: "A romantic novel about Elizabeth Bennet and Mr. Darcy."
  },
  {
    uuid: "4",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    publishedDate: "1925-04-10",
    isbn: "978-0-7432-7356-5",
    summary: "A story of Jay Gatsby's pursuit of the American Dream in the Jazz Age."
  }
];

// API Routes
app.get('/api/books', (req, res) => {
  try {
    let result = [...books];
    const { genre, author, search } = req.query;
    
    if (genre) {
      result = result.filter(book => 
        book.genre.toLowerCase().includes(genre.toLowerCase())
      );
    }
    
    if (author) {
      result = result.filter(book => 
        book.author.toLowerCase().includes(author.toLowerCase())
      );
    }
    
    if (search) {
      result = result.filter(book => 
        book.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    console.log(`API called with filters: genre=${genre}, author=${author}, search=${search}`);
    console.log(`Returning ${result.length} books`);
    
    res.json(result);
  } catch (error) {
    console.error('Error in /api/books:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/books/:uuid', (req, res) => {
  try {
    const book = books.find(b => b.uuid === req.params.uuid);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ error: 'Book not found' });
    }
  } catch (error) {
    console.error('Error in /api/books/:uuid:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📚 Library Management System is ready!`);
  console.log(`💻 Open http://localhost:${PORT} in your browser`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Server is shutting down...');
  process.exit(0);
});