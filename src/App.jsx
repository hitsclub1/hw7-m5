import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './Pages/Home'
import Contacts from './Pages/Contacts'
import Detail from './Pages/Detail'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-100 text-gray-900">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <nav className="flex gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'font-bold underline' : 'hover:underline'
            }
          >
            Главная
          </NavLink>
          <NavLink
            to="/contacts"
            className={({ isActive }) =>
              isActive ? 'font-bold underline' : 'hover:underline'
            }
          >
            Контакты
          </NavLink>
        </nav>
      </header>

      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/detail/:id" element={<Detail />} />
        </Routes>
      </main>

      <footer className="bg-gray-200 text-center p-4">
        © 2026 Мини-проект React + Vite
      </footer>
    </div>
  )
}
