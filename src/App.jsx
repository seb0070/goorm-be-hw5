import { useState } from 'react'
import BookCard from './components/BookCard'
import { mockBooks } from './data/mockBooks'
import './App.css'

function App() {
  const [books] = useState(mockBooks)

  return (
    <main className="app">
      <h1>나의 서재</h1>

      {books.length === 0 ? (
        <p className="empty-message">아직 기록된 책이 없습니다. 첫 책을 등록해 보세요.</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </main>
  )
}

export default App
