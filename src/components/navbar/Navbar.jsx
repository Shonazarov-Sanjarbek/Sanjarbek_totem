import React from 'react'
import logo from "../../assets/logo.png";
import telegram from "../../assets/telegram.png";
import watsapp from "../../assets/watsapp.png";

function Navbar() {
  return (
    <div className='container'>
      <div className="navbar">
        <div className="navbar__logo">
          <img src={logo} alt="Totem logo" />
          <p>Totem-Service</p>
        </div>

        <div className="navbar__icons">
          <img src={telegram} alt="Telegram" />
          <img src={watsapp} alt="WhatsApp" />
        </div>

        <div className="navbar__desc">
          <div className='navbar__text'>
            <p>totem-service@mail.ru</p>
            <p>Понедельник - Суббота</p>
            <p>09:00 - 20:00</p>
          </div>
          <div className='navbar__call'>
            <p>+998 71 277 52 91 / +998 71 277 05 74</p>
            <p>+998 95 194 88 88 / +998 90 346 65 16</p>
          </div>
          <div className="navbar__comment">
            <p>
                Ташкент,пункт 9. Чиланзар 2 квартал 34 дом 39 квартира (ул Арнасай ) ориентир магазин люстр TEKLED
            </p>
          </div>
        </div>
          <div className="navbar__btn">
            <button><a target='_blank' href="https://t.me/Bek_8747_uzb">Заказать звонок</a></button>
          </div>
      </div>
    </div>
  )
}
export default Navbar

