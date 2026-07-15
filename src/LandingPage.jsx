import {
  ArrowUpRight,
  Banknote,
  ShieldCheck,
  Sparkles,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'
import Button from './ComPonenmin/button'
import Card from './ComPonenmin/Card'
import HeroCard from './component/HeroCard'
import image from './assets/Logo (4).png'

const products = [
  { title: 'Checking Accounts', icon: Banknote },
  { title: 'Savings Accounts', icon: Sparkles },
  { title: 'Loans & Mortgages', icon: ShieldCheck },
]

const useCases = [
  'Personal Finances',
  'Saving for the Future',
  'Homeownership',
  'Education Funding',
]

const featureCards = [
  { title: 'Online Banking', text: 'Управляйте счетами онлайн и следите за финансами в реальном времени.' },
  { title: '24/7 Account Access', text: 'Доступ к счёту в любое время с удобным приложением.' },
  { title: 'Mobile Banking App', text: 'Управление средствами со смартфона быстро и безопасно.' },
  { title: 'Secure Transactions', text: 'Шифрование и защита персональных данных на каждом шаге.' },
  { title: 'Financial Tools', text: 'Инструменты для планирования бюджета и сохранения средств.' },
  { title: 'Bill Pay & Transfers', text: 'Переводы и оплата счетов без комиссий и задержек.' },
]

const faq = [
  { question: 'How do I open an account?', answer: 'Создайте аккаунт на сайте, заполните простую форму и получите доступ за считанные минуты.' },
  { question: 'What documents are required for loans?', answer: 'Паспорт, справка о доходах и минимальный пакет документов для проверки.' },
]

const testimonials = [
  { name: 'Sara T', text: 'MyBank — мой надёжный партнёр в финансовых решениях.' },
  { name: 'John D', text: 'Удобное приложение и быстрые переводы сделали мою жизнь проще.' },
  { name: 'Emily G', text: 'Рекомендую банк за стабильность и прозрачные условия.' },
]

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050607] text-white">
      <nav className="flex items-center justify-between px-16 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
            <img src={image} className="" />
        </div>
        <ul className="hidden md:flex gap-10 text-sm text-slate-300">
          <li className="text-white">Home</li>
          <li>Careers</li>
          <li>About</li>
          <li>Security</li>
        </ul>
        <Button text="Login" />
      </nav>

      <header className="px-16 py-20 flex flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#1f1f1f] px-4 py-2 text-sm text-[#CAFF33]">
            <span className="w-2 h-2 rounded-full bg-[#CAFF33]" /> No Fees, No Credit Check
          </span>
          <div>
            <h1 className="text-5xl font-bold leading-tight">
              Welcome to <span className="text-[#CAFF33]">YourBank</span>
            </h1>
            <p className="mt-6 text-slate-300 text-lg leading-8">
              Empowering your financial journey with fast digital banking, secure transfers, and modern account tools.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button text="Open Account" />
            <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Learn More <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="rounded-3xl bg-[#111111] p-5">Secure banking for individuals and businesses.</div>
            <div className="rounded-3xl bg-[#111111] p-5">Fast onboarding and 24/7 access to your accounts.</div>
          </div>
        </div>

        <div className="relative max-w-xl">
          <HeroCard />
          <div className="absolute -bottom-10 right-10 hidden h-24 w-24 rounded-full bg-[#CAFF33]/20 blur-2xl lg:block" />
        </div>
      </header>

      <section className="px-16 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Our <span className="text-[#CAFF33]">Products</span></h2>
          <Button text="For Individuals" />
        </div>
        <div className="grid gap-6 md:grid-cols-3 mt-10">
          {products.map((product) => {
            const Icon = product.icon
            return (
              <div key={product.title} className="rounded-[32px] bg-[#111111] p-8 text-center border border-white/10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#0d0d0d] text-[#CAFF33]">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{product.title}</h3>
                <p className="mt-4 text-slate-400">Modern banking solutions with clear, easy rules and fast service.</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="px-16 py-16 bg-[#111111]">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Use <span className="text-[#CAFF33]">Cases</span></h2>
          <div className="flex gap-8 text-[#CAFF33] text-2xl font-bold">
            <span>78%</span>
            <span>63%</span>
            <span>91%</span>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 mt-10">
          {useCases.map((item) => (
            <div key={item} className="rounded-3xl bg-[#161616] p-8 text-center text-slate-300">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="px-16 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Our <span className="text-[#CAFF33]">Features</span></h2>
          <Button text="Explore More" />
        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-10">
          <div className="col-span-1 rounded-3xl bg-[#0f0f0f] p-6 border border-white/6">
            <div className="space-y-4">
              <button className="w-full text-left px-4 py-3 rounded-full bg-[#0d0d0d] text-[#CAFF33] font-semibold">Online Banking</button>
              <button className="w-full text-left px-4 py-3 rounded-full border border-white/6 text-slate-300">Financial Tools</button>
              <button className="w-full text-left px-4 py-3 rounded-full border border-white/6 text-slate-300">Customer Support</button>
            </div>
          </div>

          <div className="col-span-3 grid md:grid-cols-2 gap-6">
            {featureCards.map((item) => (
              <div key={item.title} className="relative rounded-3xl bg-[#111111] p-8 border border-white/6">
                <div className="absolute top-4 right-4 text-[#CAFF33]"><ArrowUpRight className="w-5 h-5" /></div>
                <h3 className="text-white text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-16 py-16 bg-[#111111]">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Frequently Asked <span className="text-[#CAFF33]">Questions</span></h2>
          <button className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white">Load All FAQ</button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 mt-10">
          {faq.map((item) => (
            <div key={item.question} className="rounded-3xl bg-[#161616] p-8">
              <h3 className="text-white font-semibold">{item.question}</h3>
              <p className="mt-4 text-slate-400">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-16 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Our <span className="text-[#CAFF33]">Testimonials</span></h2>
          <Button text="For Business" />
        </div>
        <div className="grid gap-6 md:grid-cols-3 mt-10 text-slate-300">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-3xl bg-[#111111] p-8">
              <p className="text-4xl text-[#CAFF33]">“</p>
              <p className="mt-6 text-white">{item.text}</p>
              <p className="mt-6 font-semibold text-[#CAFF33]">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="px-16 py-12 text-slate-400">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="w-10 h-10 bg-[#CAFF33] rounded-xl mx-auto" />
            <nav className="flex gap-8 text-sm text-slate-300">
              <span className="text-white">Home</span>
              <span>Careers</span>
              <span>About</span>
              <span>Security</span>
            </nav>
          </div>

          <div className="my-8 border-t border-white/5" />

          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-12 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#0d0d0d] p-2 text-[#CAFF33]"><Mail className="w-4 h-4"/></div>
              <span>hello@skillbirdge.com</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#0d0d0d] p-2 text-[#CAFF33]"><Phone className="w-4 h-4"/></div>
              <span>+91 91813 23 2309</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#0d0d0d] p-2 text-[#CAFF33]"><MapPin className="w-4 h-4"/></div>
              <span>Somewhere in the World</span>
            </div>
          </div>j

          <div className="mt-8 rounded-full bg-[#0d0d0d] p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center text-[#CAFF33]">f</div>
              <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center text-[#CAFF33]">t</div>
              <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center text-[#CAFF33]">in</div>
            </div>

            <div className="text-center text-sm text-slate-300">YourBank All Rights Reserved</div>

            <div className="flex items-center gap-6 text-sm text-slate-300">
              <span>Privacy Policy</span>
              <span className="h-6 w-px bg-white/10" />
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
