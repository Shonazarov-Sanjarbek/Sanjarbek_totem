import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <div className='nav'>
      <div className="container">
        <ul className="nav__wrapper">
            <Link className='nav__block' to="/">Главная</Link>
            <Link className='nav__block nav__second' to="/Расчет стоимости">Расчет стоимости</Link>
            <Link className='nav__block nav__second' to="/Каталог">Каталог</Link>
            <Link className='nav__block nav__second' to="/Преимущества">Преимущества</Link>
            <Link className='nav__block nav__second' to="/Алгоритм работы">Алгоритм работы</Link>
            <Link className='nav__block nav__second' to="/Блог">Блог</Link>
            <Link className='nav__block' to="/Онас">Онас</Link>
        </ul>
      </div>
    </div>
  )
}

export default Nav
