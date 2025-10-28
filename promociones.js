$(document).ready(function() {

  function formatMoney(n) {
    return "$" + Number(n).toLocaleString("es-AR");
  }

  function calcularTotales() {
    const productos = [];
    $(".cantidad-input").each(function() {
      const qty = parseInt($(this).val()) || 0;
      if (qty > 0) {
        productos.push({
          name: $(this).data("name"),
          price: Number($(this).data("price")),
          qty: qty
        });
      }
    });

    let subtotal = 0;
    productos.forEach(p => subtotal += p.price * p.qty);

    let descuento = 0;
    let promoAplicada = "-";

    // 1️⃣ Promo 50% en el segundo igual
    let desc50 = 0;
    productos.forEach(p => {
      if(p.qty >= 2) {
        const pares = Math.floor(p.qty / 2);
        desc50 += pares * p.price * 0.5;
      }
    });

    // 2️⃣ Promo 3x2 combinando
    let totalItems = productos.reduce((sum, p) => sum + p.qty, 0);
    let desc3x2 = 0;
    if(totalItems >= 3){
      // se aplica al producto más barato
      const allPrices = [];
      productos.forEach(p => {
        for(let i=0;i<p.qty;i++) allPrices.push(p.price);
      });
      allPrices.sort((a,b)=>a-b);
      desc3x2 = allPrices[0]; // menor valor gratis
    }

    // 3️⃣ Promo 10% > 16.000
    let desc10 = subtotal * 0.1;

    // Elegir mejor descuento
    const descuentos = [
      {desc: desc50, promo: "50% en el segundo producto igual"},
      {desc: desc3x2, promo: "3x2 combinando productos"},
      {desc: subtotal >= 16000 ? desc10 : 0, promo: "10% de descuento > $16.000"}
    ];

    const mejor = descuentos.reduce((max,d) => d.desc > max.desc ? d : max, {desc:0,promo:"-"});

    descuento = mejor.desc;
    promoAplicada = descuento > 0 ? mejor.promo : "-";

    const totalFinal = subtotal - descuento;

    // Actualizar HTML
    $("#subtotal").text(formatMoney(subtotal));
    $("#promo-aplicada").text(promoAplicada);
    $("#descuento").text(formatMoney(descuento));
    $("#total-final").text(formatMoney(totalFinal));
  }

  $(".cantidad-input").on("input", calcularTotales);

});
