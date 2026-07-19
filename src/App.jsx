import { useState } from 'react'
import BookCard from './components/BookCard'
import BookForm from './components/BookForm'
import { mockBooks } from './data/mockBooks'
import './App.css'

function App() {
  const [books, setBooks] = useState(mockBooks)
  const [editingBook, setEditingBook] = useState(null)

  const handleAddBook = (bookData) => {
    const newBook = { id: crypto.randomUUID(), ...bookData }
    // books.push(newBook) 처럼 기존 배열을 직접 바꾸면 React가 "값이 바뀌었다"는 걸
    // 감지하지 못해 화면이 리렌더링되지 않을 수 있다. 그래서 스프레드로 새 배열을
    // 만들어 setBooks에 전달해, React가 이전 배열과 다른 참조임을 알아채게 한다.
    setBooks((prevBooks) => [...prevBooks, newBook])
  }

  const handleUpdateBook = (bookData) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === editingBook.id ? { ...book, ...bookData } : book,
      ),
    )
    setEditingBook(null)
  }

  const handleFormSubmit = (bookData) => {
    if (editingBook) {
      handleUpdateBook(bookData)
    } else {
      handleAddBook(bookData)
    }
  }

  const handleCancelEdit = () => {
    setEditingBook(null)
  }

  const handleDeleteBook = (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }

    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id))

    if (editingBook?.id === id) {
      setEditingBook(null)
    }
  }

  return (
    <main className="app">
      <h1>나의 서재</h1>

      <BookForm
        onSubmit={handleFormSubmit}
        editingBook={editingBook}
        onCancel={handleCancelEdit}
      />

      {books.length === 0 ? (
        <p className="empty-message">아직 기록된 책이 없습니다. 첫 책을 등록해 보세요.</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={setEditingBook}
              onDelete={handleDeleteBook}
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default App
