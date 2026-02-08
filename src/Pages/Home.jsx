import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const items = [
    { id: 1, title: 'Карточка 1', description: 'Описание первой карточки' },
    { id: 2, title: 'Карточка 2', description: 'Описание второй карточки' },
    { id: 3, title: 'Карточка 3', description: 'Описание третьей карточки' },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Главная страница</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(item => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
            <p className="mb-4">{item.description}</p>
            <Link
              to={`/detail/${item.id}`}
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Подробнее
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
