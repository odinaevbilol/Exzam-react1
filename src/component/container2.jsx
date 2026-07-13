import Button from '../ComPonenmin/button'

function Container2() {
  return (
    <section className="flex items-center
      justify-between px-16 py-20">
      <div>
        <p className="text-gray-400 text-[14px] mb-4">
          No Fees, No Credit Check
        </p>
        <h1 className="text-white text-[40px] font-bold">
          Welcome to MyBank
        </h1>
        <h2 className="text-[#CAFF33] text-[28px] mt-2">
          Empowering Your Financial Journey
        </h2>
        <div className="mt-8">
          <Button text="Open Account" />
        </div>
      </div>
      <img src="/hero-card.png" className="w-80" />
    </section>
  )
}

export default Container2