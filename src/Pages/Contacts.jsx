import React from 'react'
import { Link } from 'react-router-dom'

export default function Contacts() {
  const items = [
    { id: 1, title: 'Контакт 1', description: 'Описание контакта 1' },
    { id: 2, title: 'Контакт 2', description: 'Описание контакта 2' },
    { id: 3, title: 'Контакт 3', description: 'Описание контакта 3' },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Контакты</h1>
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
