const STATUS_LABEL = {
  want: '읽고 싶은 책',
  reading: '읽는 중',
  done: '완독',
}

function BookCard({ book, onEdit }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p className="book-author">{book.author}</p>
      <p className="book-meta">
        {book.category} · {STATUS_LABEL[book.status] ?? book.status}
      </p>
      {book.rating != null && <p className="book-rating">{'★'.repeat(book.rating)}</p>}
      {book.review && <p className="book-review">{book.review}</p>}
      <button type="button" className="book-edit-button" onClick={() => onEdit(book)}>
        수정
      </button>
    </div>
  )
}

export default BookCard
