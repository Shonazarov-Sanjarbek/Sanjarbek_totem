import React from "react";
import PriceCard from "../PriceCard/PriceCard";
function Price() {
  const top = [
    {
      num: "01",
      title: "Подберём оборудование под ваши задачи:",
      desc: "от систем пожарной безопасности до охранных решений — для предприятий, офисов и частных объектов.",
    },
    {
      num: "02",
      title: "Поможем оформить заказ любым удобным способом:",
      desc: "по безналичному расчёту, банковской карте или наличными.",
    },
    {
      num: "03",
      title: "Сопровождаем на всех этапах:",
      desc: "от подбора оборудования до поставки и монтажа.",
    },
    {
      num: "04",
      title: "Реализуем индивидуальные заказы:",
      desc: "производство под размеры, комплектацию и поставку из-за рубежа.",
    },
    {
      num: "05",
      title: "Гибкая система скидок для постоянных клиентов:",
      desc: "персональные условия и выгодные предложения.",
    },
    {
      num: "06",
      title: "Работаем с 2011 года —",
      desc: "ваш надёжный партнёр в сфере противопожарного и охранного оборудования.",
    },
  ];
  return (
    <div className="container">
      <div className="price">
        <div className="price__block">
          <p className="price__subtitle">Мы не берём лишних наценок!</p>
          <p className="price__title">Цена у нас = Цена производителя</p>
        </div>
        <div className="price__wrapper">
          {top.map((item, index) => (
            <PriceCard key={index} top={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default Price;
