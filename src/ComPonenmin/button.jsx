function Button(props) {
  return (
    <button className="bg-[#CAFF33] text-black px-6 py-3
      rounded-full font-bold text-[16px] shadow-[0_6px_20px_rgba(202,255,51,0.12)] hover:translate-y-0.5 transition-transform">
      {props.text}
    </button>
  )
}

export default Button