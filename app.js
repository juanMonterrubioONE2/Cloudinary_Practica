// Configuración 
const CLOUD_NAME = "dlkjidldd";       // ← Pon tu Cloud Name real aquí
const PRESET = "subida_imagen";           // ← Pon tu Upload Preset real aquí

const zona    = document.getElementById("zona");
const input   = document.getElementById("fileInput");
const boton   = document.getElementById("subir");
const vista   = document.getElementById("vista");
const texto   = zona.querySelector("p");

zona.onclick = () => input.click();

input.onchange = () => {
  const archivo = input.files[0];
  if (!archivo) return;

  if (!archivo.type.startsWith("image/")) {
    alert("Solo puedes subir imágenes");
    return;
  }

  const lector = new FileReader();
  lector.onload = (e) => {
    vista.src = e.target.result;
    vista.style.display = "block";
    texto.textContent = "Imagen lista para subir";
  };
  lector.readAsDataURL(archivo);

  boton.disabled = false;
};

boton.onclick = () => {
  const archivo = input.files[0];
  if (!archivo) return;

  const datos = new FormData();
  datos.append("file", archivo);
  datos.append("upload_preset", PRESET);

  zona.classList.add("cargando");
  boton.textContent = "Subiendo...";
  boton.disabled = true;

  fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: datos
  })
  .then(respuesta => {
    if (!respuesta.ok) {
      return respuesta.json().then(err => {
        throw new Error(err.error?.message || "Error " + respuesta.status);
      });
    }
    return respuesta.json();
  })
  .then(datos => {
    vista.src = datos.secure_url;
    texto.textContent = "¡Subida exitosa!";
    alert("Imagen subida correctamente");
  })
  .catch(error => {
    alert("Error: " + error.message);
  })
  .finally(() => {
    zona.classList.remove("cargando");
    boton.textContent = "Subir";
    boton.disabled = true;   
  });
};