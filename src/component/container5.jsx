const tools = [
  'Startups', 'Cash Flow',
  'Expansion', 'Payments',
]

function Container5() {
  return (
    <section className="px-16 py-16">
      <div className="flex gap-12 items-center">
        <div className="w-1/2">
          <h3 className="text-white text-[20px] font-bold">
            For <span className="text-[#CAFF33]">
            Business</span>
          </h3>
          <div className="flex gap-10 mt-6 text-[28px]
            font-bold text-[#CAFF33]">
            <p>65%</p><p>70%</p><p>45%</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 w-1/2">
          {tools.map((t) => (
            <div key={t} className="bg-[#161616] p-6
              rounded-xl text-white text-center">
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Container5