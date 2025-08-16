import { Link } from "react-router-dom";

const productos = [
  {
    "nombre": "Camiseta Deportiva",
    "imagenUrl": "https://m.media-amazon.com/images/I/51OMczVQm4L._AC_SX466_.jpg",
    "precioEntero": 25,
    "precioDecimal": 99,
    "fechaEntrega": "Mon, December 30",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Auriculares Inalámbricos",
    "imagenUrl": "https://m.media-amazon.com/images/I/71Wi4pBzwbL._AC_UY218_.jpg",
    "precioEntero": 75,
    "precioDecimal": 50,
    "fechaEntrega": "Thu, November 25",
    "redirect": "https://www.amazon.com",
    "colors": {
      "codigo": "#fsdhr43",
      "saturacion": "100"
    }
  },
  {
    "nombre": "Mochila Escolar",
    "imagenUrl": "https://m.media-amazon.com/images/I/81WjalMN8mL._AC_UY218_.jpg",
    "precioEntero": 40,
    "precioDecimal": 0,
    "fechaEntrega": "Wed, July 20",
    "redirect": "https://www.facebook.com"
  },
  {
    "nombre": "Smartwatch",
    "imagenUrl": "https://m.media-amazon.com/images/I/81DfdacrOmL._AC_UY218_.jpg",
    "precioEntero": 120,
    "precioDecimal": 75,
    "fechaEntrega": "Sat, August 13",
    "redirect": "https://www.tiktok.com"
  },
  {
    "nombre": "Zapatillas Running",
    "imagenUrl": "https://m.media-amazon.com/images/I/51xqcM6XFAL._AC_UL320_.jpg",
    "precioEntero": 60,
    "precioDecimal": 20,
    "fechaEntrega": "Mon, November 20",
    "redirect": "https://www.mozilla.com"
  },
  {
    "nombre": "Botella de Agua",
    "imagenUrl": "https://m.media-amazon.com/images/I/61h8Dgf8NxL._AC_UL320_.jpg",
    "precioEntero": 15,
    "precioDecimal": 49,
    "fechaEntrega": "Tue, August 23",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Mouse Gamer",
    "imagenUrl": "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UY218_.jpg",
    "precioEntero": 49,
    "precioDecimal": 90,
    "fechaEntrega": "Sun, October 15",
    "redirect": "https://www.reddit.com"
  },
  {
    "nombre": "Camiseta Deportiva",
    "imagenUrl": "https://m.media-amazon.com/images/I/51OMczVQm4L._AC_SX466_.jpg",
    "precioEntero": 25,
    "precioDecimal": 99,
    "fechaEntrega": "Mon, December 30",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Auriculares Inalámbricos",
    "imagenUrl": "https://m.media-amazon.com/images/I/71Wi4pBzwbL._AC_UY218_.jpg",
    "precioEntero": 75,
    "precioDecimal": 50,
    "fechaEntrega": "Thu, November 25",
    "redirect": "https://www.amazon.com"
  },
  {
    "nombre": "Mochila Escolar",
    "imagenUrl": "https://m.media-amazon.com/images/I/81WjalMN8mL._AC_UY218_.jpg",
    "precioEntero": 40,
    "precioDecimal": 0,
    "fechaEntrega": "Wed, July 20",
    "redirect": "https://www.facebook.com"
  },
  {
    "nombre": "Smartwatch",
    "imagenUrl": "https://m.media-amazon.com/images/I/81DfdacrOmL._AC_UY218_.jpg",
    "precioEntero": 120,
    "precioDecimal": 75,
    "fechaEntrega": "Sat, August 13",
    "redirect": "https://www.tiktok.com"
  },
  {
    "nombre": "Zapatillas Running",
    "imagenUrl": "https://m.media-amazon.com/images/I/51xqcM6XFAL._AC_UL320_.jpg",
    "precioEntero": 60,
    "precioDecimal": 20,
    "fechaEntrega": "Mon, November 20",
    "redirect": "https://www.mozilla.com"
  },
  {
    "nombre": "Botella de Agua",
    "imagenUrl": "https://m.media-amazon.com/images/I/61h8Dgf8NxL._AC_UL320_.jpg",
    "precioEntero": 15,
    "precioDecimal": 49,
    "fechaEntrega": "Tue, August 23",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Mouse Gamer",
    "imagenUrl": "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UY218_.jpg",
    "precioEntero": 49,
    "precioDecimal": 90,
    "fechaEntrega": "Sun, October 15",
    "redirect": "https://www.reddit.com"
  },
  {
    "nombre": "Camiseta Deportiva",
    "imagenUrl": "https://m.media-amazon.com/images/I/51OMczVQm4L._AC_SX466_.jpg",
    "precioEntero": 25,
    "precioDecimal": 99,
    "fechaEntrega": "Mon, December 30",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Auriculares Inalámbricos",
    "imagenUrl": "https://m.media-amazon.com/images/I/71Wi4pBzwbL._AC_UY218_.jpg",
    "precioEntero": 75,
    "precioDecimal": 50,
    "fechaEntrega": "Thu, November 25",
    "redirect": "https://www.amazon.com"
  },
  {
    "nombre": "Mochila Escolar",
    "imagenUrl": "https://m.media-amazon.com/images/I/81WjalMN8mL._AC_UY218_.jpg",
    "precioEntero": 40,
    "precioDecimal": 0,
    "fechaEntrega": "Wed, July 20",
    "redirect": "https://www.facebook.com"
  },
  {
    "nombre": "Smartwatch",
    "imagenUrl": "https://m.media-amazon.com/images/I/81DfdacrOmL._AC_UY218_.jpg",
    "precioEntero": 120,
    "precioDecimal": 75,
    "fechaEntrega": "Sat, August 13",
    "redirect": "https://www.tiktok.com"
  },
  {
    "nombre": "Zapatillas Running",
    "imagenUrl": "https://m.media-amazon.com/images/I/51xqcM6XFAL._AC_UL320_.jpg",
    "precioEntero": 60,
    "precioDecimal": 20,
    "fechaEntrega": "Mon, November 20",
    "redirect": "https://www.mozilla.com"
  },
  {
    "nombre": "Botella de Agua",
    "imagenUrl": "https://m.media-amazon.com/images/I/61h8Dgf8NxL._AC_UL320_.jpg",
    "precioEntero": 15,
    "precioDecimal": 49,
    "fechaEntrega": "Tue, August 23",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Mouse Gamer",
    "imagenUrl": "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UY218_.jpg",
    "precioEntero": 49,
    "precioDecimal": 90,
    "fechaEntrega": "Sun, October 15",
    "redirect": "https://www.reddit.com"
  },
  {
    "nombre": "Camiseta Deportiva",
    "imagenUrl": "https://m.media-amazon.com/images/I/51OMczVQm4L._AC_SX466_.jpg",
    "precioEntero": 25,
    "precioDecimal": 99,
    "fechaEntrega": "Mon, December 30",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Auriculares Inalámbricos",
    "imagenUrl": "https://m.media-amazon.com/images/I/71Wi4pBzwbL._AC_UY218_.jpg",
    "precioEntero": 75,
    "precioDecimal": 50,
    "fechaEntrega": "Thu, November 25",
    "redirect": "https://www.amazon.com"
  },
  {
    "nombre": "Mochila Escolar",
    "imagenUrl": "https://m.media-amazon.com/images/I/81WjalMN8mL._AC_UY218_.jpg",
    "precioEntero": 40,
    "precioDecimal": 0,
    "fechaEntrega": "Wed, July 20",
    "redirect": "https://www.facebook.com"
  },
  {
    "nombre": "Smartwatch",
    "imagenUrl": "https://m.media-amazon.com/images/I/81DfdacrOmL._AC_UY218_.jpg",
    "precioEntero": 120,
    "precioDecimal": 75,
    "fechaEntrega": "Sat, August 13",
    "redirect": "https://www.tiktok.com"
  },
  {
    "nombre": "Zapatillas Running",
    "imagenUrl": "https://m.media-amazon.com/images/I/51xqcM6XFAL._AC_UL320_.jpg",
    "precioEntero": 60,
    "precioDecimal": 20,
    "fechaEntrega": "Mon, November 20",
    "redirect": "https://www.mozilla.com"
  },
  {
    "nombre": "Botella de Agua",
    "imagenUrl": "https://m.media-amazon.com/images/I/61h8Dgf8NxL._AC_UL320_.jpg",
    "precioEntero": 15,
    "precioDecimal": 49,
    "fechaEntrega": "Tue, August 23",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Mouse Gamer",
    "imagenUrl": "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UY218_.jpg",
    "precioEntero": 49,
    "precioDecimal": 90,
    "fechaEntrega": "Sun, October 15",
    "redirect": "https://www.reddit.com"
  },
  {
    "nombre": "Camiseta Deportiva",
    "imagenUrl": "https://m.media-amazon.com/images/I/51OMczVQm4L._AC_SX466_.jpg",
    "precioEntero": 25,
    "precioDecimal": 99,
    "fechaEntrega": "Mon, December 30",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Auriculares Inalámbricos",
    "imagenUrl": "https://m.media-amazon.com/images/I/71Wi4pBzwbL._AC_UY218_.jpg",
    "precioEntero": 75,
    "precioDecimal": 50,
    "fechaEntrega": "Thu, November 25",
    "redirect": "https://www.amazon.com"
  },
  {
    "nombre": "Mochila Escolar",
    "imagenUrl": "https://m.media-amazon.com/images/I/81WjalMN8mL._AC_UY218_.jpg",
    "precioEntero": 40,
    "precioDecimal": 0,
    "fechaEntrega": "Wed, July 20",
    "redirect": "https://www.facebook.com"
  },
  {
    "nombre": "Smartwatch",
    "imagenUrl": "https://m.media-amazon.com/images/I/81DfdacrOmL._AC_UY218_.jpg",
    "precioEntero": 120,
    "precioDecimal": 75,
    "fechaEntrega": "Sat, August 13",
    "redirect": "https://www.tiktok.com"
  },
  {
    "nombre": "Zapatillas Running",
    "imagenUrl": "https://m.media-amazon.com/images/I/51xqcM6XFAL._AC_UL320_.jpg",
    "precioEntero": 60,
    "precioDecimal": 20,
    "fechaEntrega": "Mon, November 20",
    "redirect": "https://www.mozilla.com"
  },
  {
    "nombre": "Botella de Agua",
    "imagenUrl": "https://m.media-amazon.com/images/I/61h8Dgf8NxL._AC_UL320_.jpg",
    "precioEntero": 15,
    "precioDecimal": 49,
    "fechaEntrega": "Tue, August 23",
    "redirect": "https://www.google.com"
  },
  {
    "nombre": "Mouse Gamer",
    "imagenUrl": "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UY218_.jpg",
    "precioEntero": 49,
    "precioDecimal": 90,
    "fechaEntrega": "Sun, October 15",
    "redirect": "https://www.reddit.com"
  }
]



function Cards() {
  {/* JAVASCRIPT */ }

  {/* FIN JAVASCRIPT */ }

  return (
    <>
    {/* HTML */}
      {productos.map((producto, index) => (
        <div key={index} className="my-4 w-[270px]">

          <img className="w-full object-contain h-[325px]" src={producto.imagenUrl} />

          <Link to="/product" className="flex hover:text-orange-400 leading-[20px]">
            {producto.nombre}
          </Link>

          <p className="text-[12px] mt-2">
            Options: <Link className="text-blue-500" to="/product">8 sizes</Link>
          </p>

          <p className="mt-2 text-[14px] text-gray-600">5K+ bought in past month</p>

          <p className="font-[500] text-[24px] flex items-start">
            <span className="text-[12px] mt-[5px]">$</span> {producto.precioEntero}
            <span className="text-[12px] mt-[5px]"> {producto.precioDecimal} </span>
            <span className="text-gray-600 text-[12px] mt-[14px] ml-[5px]"> List:
              <span className="ml-[4px] line-through">$60</span>
            </span>
          </p>

          <p className="text-[13px]">
            Delivery <span className="font-bold"> {producto.fechaEntrega} </span>
          </p>

          <p className="text-[12px]">Ships to Bolivia</p>

          <Link to={producto.redirect} className="rounded-full py-2 px-4 bg-[#fcdb14] text-[12px]">Add to Cart</Link>
        </div>
      ))}
      {/* FIN HTML */}
    </>
  );

}

export default Cards;