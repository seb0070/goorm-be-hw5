import { useEffect, useMemo, useState } from 'react'
import BookCard from './components/BookCard'
import BookForm from './components/BookForm'
import Modal from './components/Modal'
import StatusTabs from './components/StatusTabs'
import { supabase } from './lib/supabaseClient'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingBook, setEditingBook] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredBooks = useMemo(() => {
    if (statusFilter === 'all') {
      return books
    }
    return books.filter((book) => book.status === statusFilter)
  }, [books, statusFilter])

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
      return false
    }

    setBooks((prevBooks) => [...prevBooks, data])
    return true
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
      return false
    }

    setBooks((prevBooks) =>
      prevBooks.map((book) => (book.id === data.id ? data : book)),
    )
    return true
  }

  const handleFormSubmit = async (bookData) => {
    const success = editingBook
      ? await handleUpdateBook(bookData)
      : await handleAddBook(bookData)

    if (success) {
      setIsModalOpen(false)
      setEditingBook(null)
    }
  }

  const handleOpenCreateModal = () => {
    setEditingBook(null)
    setIsModalOpen(true)
  }

  const handleEditRequest = (book) => {
    setEditingBook(book)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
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
      handleCloseModal()
    }
  }

  return (
    <main className="app">
      <h1>나의 책 정원</h1>

      <StatusTabs value={statusFilter} onChange={setStatusFilter} />

      {isLoading ? (
        <p className="empty-message">불러오는 중...</p>
      ) : filteredBooks.length === 0 ? (
        <p className="empty-message">
          {statusFilter === 'all'
            ? '아직 기록된 책이 없습니다. 첫 책을 등록해 보세요.'
            : '해당 상태의 책이 아직 없습니다.'}
        </p>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={handleEditRequest}
              onDelete={handleDeleteBook}
            />
          ))}
        </div>
      )}

      <button type="button" className="fab-add-button" onClick={handleOpenCreateModal} aria-label="새 책 등록하기">
        🌱
      </button>

      {isModalOpen && (
        <Modal onClose={handleCloseModal}>
          <BookForm onSubmit={handleFormSubmit} editingBook={editingBook} onCancel={handleCloseModal} />
        </Modal>
      )}
    </main>
  )
}

export default App
