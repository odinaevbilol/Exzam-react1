function Card({ title, text, Icon }) {
  return (
    <article className="bg-[#111111] p-6 rounded-3xl border border-white/8 shadow-md">
      <div className="flex items-start gap-4">
        {Icon ? (
          <div className="rounded-full bg-[#0d0d0d] p-3 text-[#CAFF33]"><Icon className="w-5 h-5" /></div>
        ) : (
          <div className="w-3" />
        )}
        <div>
          <h3 className="text-white text-lg font-semibold mb-1">{title}</h3>
          <p className="text-slate-400 text-sm leading-6">{text}</p>
        </div>
      </div>
    </article>
  )
}

export default Card
