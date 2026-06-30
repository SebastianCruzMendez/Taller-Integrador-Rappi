// Se crean variables del cliente
let cliente = "Vanessa"
let ciudad = "Bogotá"
let rappiPrime = true;

console.log ("Hola " + cliente + ", tu pedido a domicilio es para " + ciudad) 

if (rappiPrime) {
    console.log ("El cliente tiene rappi prime: Si");
  }  else {
    console.log ("El cliente tiene rappi prime: No")
  }


// se genera el pedido del cliente
  let pedido = ["Burrito de carne", "jugo hit", "tostadas", "taco al pastor"]
  console.log ("Pedido del cliente:" + pedido)
  //se imprime el primer producto
  console.log ("Primer producto del pedido: " + pedido [0])
// se añade el postre
  pedido.push (" postre")
  console.log ("Pedido actualizado con nueva orden: " + pedido)
// se elimina la ultima orden
  pedido.pop (4)
  console.log ("Pedido actualizado: " + pedido)
// se cuenta el total de productos del pedido
  let totalelementos = pedido.length
  console.log ("Total productos de la orden: " + totalelementos)

  let pedidoCompleto = {
    Nombre: cliente,
    Ciudad: ciudad,
    Pedido: pedido,
    Estado: "En preparacion"
    };
  console.log (pedidoCompleto)
//nombre desde el pedido
  console.log ("Nombre desde el pedido: " + pedidoCompleto.Nombre)
// cambiar el estado
  pedidoCompleto.Estado = "En camino"
  console.log (pedidoCompleto)
// cuando el valor esta entre comillas el programa lo toma como texto y por esta razon el resultado no es correcto.
  let valorSubTotal = (58300)
  let valorDomicilio = (6000)
  const valorPropina = 0.10

  let subtotal = (valorSubTotal + valorDomicilio)
  console.log ("Valor a pagar: " + subtotal)

  let propina = (subtotal * 0.10)
  let valorConPropina = (subtotal + propina)

  console.log ("Valor con propina incluida: " + valorConPropina)




  

