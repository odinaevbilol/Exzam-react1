import { Banknote, PiggyBank, House }
  from 'lucide-react'

function Container3() {
  return (
    <section className="px-16 py-16">
      <h2 className="text-white text-[28px] font-bold">
        Our <span className="text-[#CAFF33]">Products</span>
      </h2>
      <div className="grid grid-cols-3 gap-6 mt-10">
        <div className="bg-[#161616] p-8 rounded-xl
          text-center">
          <Banknote className="mx-auto text-[#CAFF33]" />
          <h3 className="text-white font-bold mt-4">
            Checking Accounts
          </h3>
        </div>
        <div className="bg-[#161616] p-8 rounded-xl
          text-center">
          <PiggyBank className="mx-auto text-[#CAFF33]" />
          <h3 className="text-white font-bold mt-4">
            Savings Accounts
          </h3>
        </div>
        <div className="bg-[#161616] p-8 rounded-xl
          text-center">
          <House className="mx-auto text-[#CAFF33]" />
          <h3 className="text-white font-bold mt-4">
            Loans & Mortgages
          </h3>
        </div>
      </div>
    </section>
  )
}

export default Container3