import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function Detail() {
  const { id } = useParams()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Детальная страница</h1>
      <div className="bg-white p-6 rounded-xl shadow-md max-w-lg">
        <p className="mb-4 text-lg">Вы открыли деталь с ID: <strong>{id}</strong></p>
        <p className="mb-4">
         Здесь была инфа или описание карточки с ID {id}</p>
        <Link
          to="/"
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Назад на главную
        </Link>
      </div>
    </div>
  )
}
