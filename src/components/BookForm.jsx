import { useState } from 'react'

const EMPTY_FORM = {
  title: '',
  author: '',
  category: '',
  status: 'want',
  rating: '',
  review: '',
}

function BookForm({ onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM)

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
      <button type="submit">등록</button>
    </form>
  )
}

export default BookForm
