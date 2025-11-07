document.getElementById("registroForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const telefono = document.getElementById("telefono").value;
  const regex = /^\d{3} \d{2} \d{2} \d{2}$/;
  if (!regex.test(telefono)) {
    alert("Formato de teléfono incorrecto. Usa xxx xx xx xx");
    return;
  }
  document.getElementById("libros").style.display = "block";
});

function calcular() {
  const precio = parseFloat(document.getElementById("precio").value);
  const iva = parseFloat(document.getElementById("iva").value);
  if (isNaN(precio)) {
    alert("Ingresa un precio válido");
    return;
  }
  const total = (precio * (1 + iva)).toFixed(2);
  document.getElementById("resultado").value = `$${total}`;
}