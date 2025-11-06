import React from "react";
import hero from "../../assets/hero.png"
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero__block">
          <div className="hero__desc">
            <h1 className="hero__subtitle">
              Продажа противопожарного <span>и охранного</span> оборудования <span>по
              всему</span> Узбекистану
            </h1>
            <span className="hero__text">Всё оборудование сертифицировано</span>
            <span className="hero__text">Возможность заказа под размеры и комплектацию</span>
            <span className="hero__text">Индивидуальный подход</span>
            <button className="hero__btn">
              <Link to="/Расчет стоимости">
                Рассчитать стоимость
              </Link>
            </button>
            <button className="hero__btn"> 
              <Link to="/Каталог">
                Посмотреть каталог
              </Link>
            </button>
          </div>
          <div className="hero__img">
            <img src={hero} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
