import React, { useState } from 'react'

function App () {
  const [editIndex, setEditIndex] = useState(null)
  const [blogs, setBlogs] = useState([])
  const [blog, setBlog] = useState({
    img: '',
    title: '',
    desc: ''
  })

  const handleSubmit = e => {
    e.preventDefault()

    if (editIndex !== null) {
      setBlogs(prev =>
        prev.map((item, index) => {
          index === editIndex ? blog : item
        })
      )
    } else {
      setBlogs(prev => [...prev, blog])
    }

    setBlog({
      img: '',
      title: '',
      desc: ''
    })
  }
  const handleAddBlog = e => {
    const { name, value } = e.target
    setBlog(prev => ({
      ...prev,
      [name]: value
    }))
  }
  const handleDelete = index => {
    setBlogs(blogs.filter((_, i) => i !== index))
  }
  const handleEditBlog = index => {
    setBlog(blogs[index])
    setEditIndex(index)
  }

  return (
    <div className='bg-light min-vh-100'>
      <h2 className='bg-info text-center text-dark p-3 mb-4 shadow-sm'>
        Blog Writing Page
      </h2>

      <form
        onSubmit={handleSubmit}
        className='container bg-white border rounded-3 shadow-sm p-4 mx-auto'
        style={{ maxWidth: '600px' }}
      >
        <label htmlFor='img-url' className='form-label fw-semibold'>
          Image URL:
        </label>

        <input
          onChange={handleAddBlog}
          className='form-control mb-3'
          value={blog.img}
          type='url'
          id='img-url'
          name='img'
        />

        <label htmlFor='title' className='form-label fw-semibold'>
          Title:
        </label>

        <input
          onChange={handleAddBlog}
          className='form-control mb-3'
          value={blog.title}
          type='text'
          id='title'
          name='title'
        />

        <label htmlFor='desc' className='form-label fw-semibold'>
          Content:
        </label>

        <textarea
          onChange={handleAddBlog}
          className='form-control mb-3'
          value={blog.desc}
          id='desc'
          name='desc'
          rows='5'
        ></textarea>

        <button
          type='submit'
          className='btn btn-primary w-100'
          onClick={handleSubmit}
        >
          POST BLOG
        </button>
      </form>

      <div className='container mt-5 pb-4'>
        <h3 className='text-center mb-4'>Blog Posts List</h3>

        <ul className='list-group'>
          {blogs.map((blog, index) => (
            <li
              key={index}
              className='list-group-item rounded-3 shadow-sm p-3 mb-3 border'
            >
              <img
                src={blog.img}
                alt={blog.title}
                className='img-fluid rounded mb-3 w-100'
                style={{ maxWidth: '300px' }}
              />

              <h4 className='fw-bold'>{blog.title}</h4>

              <p className='text-secondary'>{blog.content}</p>

              <div className='d-flex gap-2'>
                <button
                  className='btn btn-danger'
                  onClick={() => handleDelete(index)}
                >
                  Delete Blog
                </button>

                <button
                  className='btn btn-success'
                  onClick={() => handleEditBlog(index)}
                >
                  Edit Blog
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
