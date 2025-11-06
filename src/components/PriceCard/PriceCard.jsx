import fire from "../../assets/fire.png"


function PriceCard({ top }) {
  return (
    <div className='price__card'>
      <div className="price__top">
        <p>{top.num}</p>
        <img src={fire} alt="" />
      </div>
      <p className="price__txt">
        {top.title}
      </p>
      <p className="price__comment">
        {top.desc}
      </p>
    </div>
  )
}

export default PriceCard
