import { ArrowUpRight, ChevronUp, ChevronDown } from 'lucide-react'

function HeroCard() {
  const transactions = [
    { title: 'Incoming', subtitle: 'Salary', amount: '+$4,800' , color: 'text-[#CAFF33]'},
    { title: 'Outgoing', subtitle: 'Rent', amount: '-$1,200', color: 'text-red-400'},
  ]

  return (
    <div className="max-w-md">
      <div className="rounded-[28px] border border-white/6 bg-gradient-to-b from-[#0e0e0e]/80 via-[#0b0b0b]/60 to-[#0a0a0a]/60 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Your Transactions</p>
            <p className="mt-2 text-3xl font-bold">$24,680</p>
          </div>
          <div className="rounded-2xl bg-[#0d0d0d] px-3 py-2 text-[#CAFF33] text-sm">+12.4%</div>
        </div>

        <div className="mt-6 space-y-3">
          {transactions.map((t) => (
            <div key={t.title} className="flex items-center justify-between rounded-2xl bg-[#0b0b0b] p-4">
              <div>
                <p className="text-sm text-slate-400">{t.title}</p>
                <p className="font-semibold">{t.subtitle}</p>
              </div>
              <p className={`${t.color} font-bold`}>{t.amount}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-[#0b0b0b] p-3 text-slate-300">USD</div>
          <div className="rounded-2xl bg-[#0b0b0b] p-3 text-slate-300">EUR</div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button className="rounded-full bg-[#CAFF33] px-4 py-2 text-black font-bold">Exchange</button>
          <div className="flex items-center gap-3 text-slate-400">
            <button className="rounded-full bg-[#0d0d0d] p-2"><ChevronUp className="w-4 h-4 text-[#CAFF33]"/></button>
            <button className="rounded-full bg-[#0d0d0d] p-2"><ChevronDown className="w-4 h-4 text-[#CAFF33]"/></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroCard
