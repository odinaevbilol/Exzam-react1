import Card from '../ComPonenmin/Card'

const faq = [
  { title: 'Как открыть счёт?',
    text: 'Нажми Open Account и заполни форму.' },
  { title: 'Что нужно для кредита?',
    text: 'Паспорт и справка о доходах.' },
  { title: 'Как зайти в счёт?',
    text: 'Кнопка Login на сайте.' },
  { title: 'Данные в безопасности?',
    text: 'Да, всё зашифровано.' },
]

function Container7() {
  return (
    <section className="px-16 py-16">
      <h2 className="text-white text-[28px] font-bold">
        Frequently Asked
        <span className="text-[#CAFF33]"> Questions</span>
      </h2>
      <div className="grid grid-cols-2 gap-4 mt-10">
        {faq.map((f) => (
          <Card key={f.title} title={f.title}
            text={f.text} />
        ))}
      </div>
    </section>
  )
}

export default Container7