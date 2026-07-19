import { useEffect, useState } from 'react'
import BookCard from './components/BookCard'
import BookForm from './components/BookForm'
import { supabase } from './lib/supabaseClient'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingBook, setEditingBook] = useState(null)

  useEffect(() => {
    const fetchBooks = async () => {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) {
        alert('책 목록을 불러오지 못했습니다: ' + error.message)
      } else {
        setBooks(data)
      }

      setIsLoading(false)
    }

    fetchBooks()
  }, [])

  const handleAddBook = async (bookData) => {
    const { data, error } = await supabase
      .from('books')
      .insert(bookData)
      .select()
      .single()

    if (error) {
      alert('책을 등록하지 못했습니다: ' + error.message)
      return
    }

    setBooks((prevBooks) => [...prevBooks, data])
  }

  const handleUpdateBook = async (bookData) => {
    const { data, error } = await supabase
      .from('books')
      .update(bookData)
      .eq('id', editingBook.id)
      .select()
      .single()

    if (error) {
      alert('책을 수정하지 못했습니다: ' + error.message)
      return
    }

    setBooks((prevBooks) =>
      prevBooks.map((book) => (book.id === data.id ? data : book)),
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

  const handleDeleteBook = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }

    const { error } = await supabase.from('books').delete().eq('id', id)

    if (error) {
      alert('책을 삭제하지 못했습니다: ' + error.message)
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

      {isLoading ? (
        <p className="empty-message">불러오는 중...</p>
      ) : books.length === 0 ? (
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
