import { Sparkles, Home, Users, BookOpen } from 'lucide-react'

const cases = [
  { title: 'Managing Personal Finances', icon: Sparkles },
  { title: 'Saving for the Future', icon: Users },
  { title: 'Homeownership', icon: Home },
  { title: 'Education Funding', icon: BookOpen },
]

function Container4() {
  return (
    <section className="px-16 py-16 bg-[#111111]">
      <h2 className="text-white text-[28px] font-bold">
        Use <span className="text-[#CAFF33]">Cases</span>
      </h2>

      <div className="mt-10 grid lg:grid-cols-2 gap-10 items-start">
        <div className="rounded-2xl bg-[#0f0f0f] p-8 shadow-inner border border-white/6">
          <div className="grid grid-cols-2 gap-6">
            {cases.map((c) => (
              <div key={c.title} className="rounded-xl bg-[#161616] p-6 text-center relative overflow-hidden">
                <div className="absolute -top-6 -left-6 w-36 h-36 bg-gradient-to-tr from-[#0f0f0f] to-transparent opacity-20 rounded-full" />
                <div className="flex items-center justify-center mb-4">
                  <div className="rounded-full bg-gradient-to-b from-[#0d0d0d] to-[#0b0b0b] p-4 shadow-[0_8px_30px_rgba(202,255,51,0.06)]">
                    <c.icon className="w-6 h-6 text-[#CAFF33]" />
                  </div>
                </div>
                <p className="text-white font-semibold">{c.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-white text-[20px] font-bold">For <span className="text-[#CAFF33]">Individuals</span></h3>
            <p className="text-slate-400 mt-3">For individuals, our mortgage services pave the way to homeownership, and our flexible personal loans provide vital support during life milestones.</p>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold text-[#CAFF33]">78%</p>
              <p className="text-sm text-slate-400 mt-2">Secure Retirement Planning</p>
            </div>

            <div className="h-16 w-px bg-white/10" />

            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold text-[#CAFF33]">63%</p>
              <p className="text-sm text-slate-400 mt-2">Manageable Debt Consolidation</p>
            </div>

            <div className="h-16 w-px bg-white/10" />

            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold text-[#CAFF33]">91%</p>
              <p className="text-sm text-slate-400 mt-2">Reducing financial burdens</p>
            </div>
          </div>

          <div>
            <button className="mt-4 rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-white">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Container4