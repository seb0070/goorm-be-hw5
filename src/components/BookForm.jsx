import { useEffect, useState } from 'react'

const EMPTY_FORM = {
  title: '',
  author: '',
  category: '',
  status: 'want',
  rating: null,
  review: '',
}

const RATING_VALUES = [1, 2, 3, 4, 5]

function BookForm({ onSubmit, editingBook, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const isEditing = editingBook != null

  useEffect(() => {
    if (editingBook) {
      setForm({
        title: editingBook.title,
        author: editingBook.author,
        category: editingBook.category,
        status: editingBook.status,
        rating: editingBook.rating ?? null,
        review: editingBook.review,
      })
    } else {
      setForm(EMPTY_FORM)
    }
  }, [editingBook])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleRatingSelect = (star) => {
    setForm((prev) => ({ ...prev, rating: star }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.title.trim() || !form.author.trim()) {
      alert('책 제목과 저자를 입력해 주세요')
      return
    }

    onSubmit({
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category.trim(),
      status: form.status,
      rating: form.rating,
      review: form.review.trim(),
    })

    setForm(EMPTY_FORM)
  }

  const handleCancel = () => {
    setForm(EMPTY_FORM)
    onCancel()
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2 className="book-form-title">
        {isEditing ? '📖 독서 기록 수정' : '🌱 정원에 새 책 심기'}
      </h2>
      <p className="book-form-subtitle">
        {isEditing
          ? '책 정보를 수정해 주세요.'
          : '내가 읽은 책의 상태와 감상평을 기록해 주세요.'}
      </p>

      <input
        type="text"
        name="title"
        placeholder="책 제목"
        value={form.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="author"
        placeholder="저자"
        value={form.author}
        onChange={handleChange}
      />
      <select name="category" value={form.category} onChange={handleChange}>
        <option value="">장르 선택</option>
        <option value="소설">소설</option>
        <option value="에세이/시">에세이/시</option>
        <option value="인문/사회">인문/사회</option>
        <option value="과학/기술">과학/기술</option>
        <option value="자기계발">자기계발</option>
        <option value="기타">기타</option>
      </select>
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="want">읽고 싶은 책</option>
        <option value="reading">읽는 중</option>
        <option value="done">완독</option>
      </select>

      <div className="star-rating-field">
        <span className="star-rating-label">별점</span>
        <div className="star-rating" role="radiogroup" aria-label="별점">
          {RATING_VALUES.map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={form.rating === star}
              aria-label={`${star}점`}
              className={`star-button${form.rating != null && star <= form.rating ? ' star-filled' : ''}`}
              onClick={() => handleRatingSelect(star)}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        name="review"
        placeholder="한 줄 감상평"
        value={form.review}
        onChange={handleChange}
      />
      <div className="book-form-actions">
        <button type="submit">{isEditing ? '수정 완료' : '등록'}</button>
        {isEditing && (
          <button type="button" onClick={handleCancel}>
            취소
          </button>
        )}
      </div>
    </form>
  )
}

export default BookForm
