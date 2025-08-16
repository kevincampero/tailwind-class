function ButtonSpecial() {
  {/* JAVASCRIPT */}
    function Saludar2() {
      window.alert("SALUDANDO")
    }
  {/* FIN JAVASCRIPT */}
  
  return (
    <>
    {/* HTML */}
      <button className="bg-[#521d85] text-white py-2 px-[16px] m-2 rounded-md" onClick={Saludar2}>
        Saludar
      </button>
    {/* FIN HTML */}
    </>
  )
}

export default ButtonSpecial;