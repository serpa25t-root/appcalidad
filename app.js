var precioDia = 35000;

function crearId() {
    var parte1 = Math.random().toString(36).substring(2, 6).toUpperCase();
    var parte2 = Math.random().toString(36).substring(2, 6).toUpperCase();
    return "CLI-" + parte1 + parte2;
}

function formatoPesos(numero) {
    return "$" + numero.toLocaleString("es-CO");
}

function borrarErrores() {
    document.getElementById("errorCorreo").textContent = "";
    document.getElementById("errorEquipos").textContent = "";
    document.getElementById("errorDias").textContent = "";
    document.getElementById("errorTipo").textContent = "";
}

function generarFactura() {
    borrarErrores();

    var correo = document.getElementById("correo").value.trim();
    var equipos = parseInt(document.getElementById("equipos").value);
    var dias = parseInt(document.getElementById("dias").value);
    var diasExtra = parseInt(document.getElementById("diasExtra").value);
    var tipo = document.getElementById("tipo").value;

    var hayError = false;

    if (correo === "" || !correo.includes("@")) {
        document.getElementById("errorCorreo").textContent = "⚠️ Ingresa un correo válido.";
        hayError = true;
    }

    if (isNaN(equipos) || equipos < 2) {
        document.getElementById("errorEquipos").textContent = "⚠️ Mínimo 2 equipos.";
        hayError = true;
    }

    if (isNaN(dias) || dias < 1) {
        document.getElementById("errorDias").textContent = "⚠️ Mínimo 1 día.";
        hayError = true;
    }

    if (tipo === "") {
        document.getElementById("errorTipo").textContent = "⚠️ Selecciona el tipo de alquiler.";
        hayError = true;
    }

    if (hayError) return;

    if (isNaN(diasExtra) || diasExtra < 0) diasExtra = 0;

    var diasTotales = dias + diasExtra;
    var subtotal = equipos * diasTotales * precioDia;

    var porcentajeExtra = diasExtra * 2;
    if (porcentajeExtra > 10) porcentajeExtra = 10;
    var descuentoExtra = (equipos * diasExtra * precioDia) * (porcentajeExtra / 100);

    var porcentajeAjuste = 0;
    var textoAjuste = "";
    var tipoAjuste = "";

    if (tipo === "2") {
        porcentajeAjuste = 5;
        textoAjuste = "Recargo domicilio (+5%):";
        tipoAjuste = "recargo";
    } else if (tipo === "3") {
        porcentajeAjuste = -5;
        textoAjuste = "Descuento establecimiento (-5%):";
        tipoAjuste = "descuento";
    }

    var valorAjuste = subtotal * (porcentajeAjuste / 100);
    var total = subtotal + valorAjuste - descuentoExtra;
    if (total < 0) total = 0;

    var id = crearId();

    var textoTipo = "";
    if (tipo === "1") textoTipo = "Dentro de la ciudad";
    if (tipo === "2") textoTipo = "Fuera de la ciudad";
    if (tipo === "3") textoTipo = "En el establecimiento";

    document.getElementById("verId").innerHTML = '<span class="idBadge">' + id + '</span>';
    document.getElementById("verCorreo").textContent = correo;
    document.getElementById("verTipo").textContent = textoTipo;
    document.getElementById("verEquipos").textContent = equipos + " equipo(s)";
    document.getElementById("verDias").textContent = dias + " día(s)";
    document.getElementById("verDiasExtra").textContent = diasExtra > 0 ? diasExtra + " día(s)" : "Ninguno";
    document.getElementById("verSubtotal").textContent = formatoPesos(subtotal);

    var filaAjuste = document.getElementById("filaAjuste");
    if (porcentajeAjuste !== 0) {
        filaAjuste.style.display = "flex";
        document.getElementById("nombreAjuste").textContent = textoAjuste;
        document.getElementById("verAjuste").innerHTML =
            tipoAjuste === "recargo"
                ? '<span class="rojo">+ ' + formatoPesos(Math.abs(valorAjuste)) + '</span>'
                : '<span class="verde">- ' + formatoPesos(Math.abs(valorAjuste)) + '</span>';
    } else {
        filaAjuste.style.display = "none";
    }

    var filaDescuento = document.getElementById("filaDescuento");
    if (diasExtra > 0) {
        filaDescuento.style.display = "flex";
        document.getElementById("nombreDescuento").textContent = "Descuento días adicionales (-" + porcentajeExtra + "%):";
        document.getElementById("verDescuento").innerHTML = '<span class="verde">- ' + formatoPesos(descuentoExtra) + '</span>';
    } else {
        filaDescuento.style.display = "none";
    }

    document.getElementById("verTotal").textContent = "💵 TOTAL A PAGAR: " + formatoPesos(Math.round(total));
    document.getElementById("factura").style.display = "block";
    document.getElementById("factura").scrollIntoView({ behavior: "smooth" });
}

function limpiarFormulario() {
    document.getElementById("correo").value = "";
    document.getElementById("equipos").value = "";
    document.getElementById("dias").value = "";
    document.getElementById("diasExtra").value = "0";
    document.getElementById("tipo").value = "";
    borrarErrores();
    document.getElementById("factura").style.display = "none";
    window.scrollTo({ top: 0, behavior: "smooth" });
}