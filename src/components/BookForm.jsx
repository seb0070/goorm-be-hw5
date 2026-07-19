import { useEffect, useState } from 'react'

const EMPTY_FORM = {
  title: '',
  author: '',
  category: '',
  status: 'want',
  rating: '',
  review: '',
}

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
        rating: editingBook.rating == null ? '' : editingBook.rating,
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
      rating: form.rating === '' ? null : Number(form.rating),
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
      <input
        type="text"
        name="category"
        placeholder="장르 (예: 소설, 인문, 기술)"
        value={form.category}
        onChange={handleChange}
      />
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="want">읽고 싶은 책</option>
        <option value="reading">읽는 중</option>
        <option value="done">완독</option>
      </select>
      <input
        type="number"
        name="rating"
        placeholder="별점 (1~5)"
        min="1"
        max="5"
        value={form.rating}
        onChange={handleChange}
      />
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
