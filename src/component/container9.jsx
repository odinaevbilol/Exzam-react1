import Button from '../ComPonenmin/button'

function Container9() {
  return (
    <section className="px-16 py-10">
      <div className="flex items-center justify-between
        bg-[#161616] rounded-2xl px-10 py-8">
        <h2 className="text-white text-[24px] font-bold">
          Start your journey with
          <span className="text-[#CAFF33]"> MyBank</span>!
        </h2>
        <Button text="Open Account" />
      </div>
    </section>
  )
}

export default Container9