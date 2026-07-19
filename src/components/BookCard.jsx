const STATUS_LABEL = {
  want: '읽고 싶은 책',
  reading: '읽는 중',
  done: '완독',
}

function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p className="book-author">{book.author}</p>
      <p className="book-meta">
        {book.category} · {STATUS_LABEL[book.status] ?? book.status}
      </p>
      {book.rating != null && <p className="book-rating">{'★'.repeat(book.rating)}</p>}
      {book.review && <p className="book-review">{book.review}</p>}
      <div className="book-card-actions">
        <button type="button" className="book-edit-button" onClick={() => onEdit(book)}>
          수정
        </button>
        <button type="button" className="book-delete-button" onClick={() => onDelete(book.id)}>
          삭제
        </button>
      </div>
    </div>
  )
}

export default BookCard
