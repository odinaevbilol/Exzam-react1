const reviews = [
  { name: 'Sara T',
    text: 'MyBank — мой надёжный партнёр.' },
  { name: 'John D',
    text: 'Открыл бизнес-счёт за 10 минут!' },
  { name: 'Emily G',
    text: 'Лучшее приложение банка.' },
]

function Container8() {
  return (
    <section className="px-16 py-16 bg-[#111111]">
      <h2 className="text-white text-[28px] font-bold">
        Our <span className="text-[#CAFF33]">
        Testimonials</span>
      </h2>
      <div className="grid grid-cols-3 gap-8 mt-10">
        {reviews.map((r) => (
          <div key={r.name} className="text-center">
            <p className="text-[#CAFF33] text-[36px]">“</p>
            <p className="text-white">{r.text}</p>
            <p className="text-[#CAFF33] font-bold mt-3">
              {r.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Container8