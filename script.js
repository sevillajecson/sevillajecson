function enviarAWhatsApp() {
    // 
    const telefonoFritanga = "50557793521"; 

    // 
    const nombre = document.getElementById('cliente-nombre').value;
    const pedido = document.getElementById('cliente-pedido').value;
    const direccion = document.getElementById('cliente-direccion').value;

    // 
    if(nombre === "" || pedido === "" || direccion === "") {
        alert("Por favor, complete todos los datos antes de enviar.");
        return;
    }

    // 
    const mensajeOriginal = "¡Hola Fritanga Guadalupe! 🌟\n" +
                            "Deseo realizar un pedido:\n\n" +
                            "👤 *Nombre:* " + nombre + "\n" +
                            "🍽️ *Pedido:* " + pedido + "\n" +
                            "📍 *Dirección:* " + direccion;

    // 
    const mensajeListo = encodeURIComponent(mensajeOriginal);

    // 
    const urlWhatsApp = "https://api.whatsapp.com/send?phone=" + telefonoFritanga + "&text=" + mensajeListo;

    // 
    window.open(urlWhatsApp, '_blank');
}