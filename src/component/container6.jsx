import Card from '../ComPonenmin/Card'

const feats = [
  { title: '24/7 Account Access',
    text: 'Доступ в любое время' },
  { title: 'Mobile Banking App',
    text: 'Банк в телефоне' },
  { title: 'Secure Transactions',
    text: 'Платежи под защитой' },
  { title: 'Bill Pay & Transfers',
    text: 'Переводы без комиссий' },
]

function Container6() {
  return (
    <section className="px-16 py-16 bg-[#111111]">
      <h2 className="text-white text-[28px] font-bold">
        Our <span className="text-[#CAFF33]">Features</span>
      </h2>
      <div className="grid grid-cols-2 gap-4 mt-10">
        {feats.map((f) => (
          <Card key={f.title} title={f.title}
            text={f.text} />
        ))}
      </div>
    </section>
  )
}

export default Container6