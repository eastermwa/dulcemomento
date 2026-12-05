const alumnos = [
 ["1216727567","ANGELICA MARIA GIRALDO TORRES","Planificador de bodas"],
 ["1025887328","CAROLINA ZAPATA OSPINA","Academia de Baile"],
 ["1022147104","DANIEL ESTEBAN ARRIETA GUERRA","Empresa Turismo"],
 ["4867299","DARWUI ELIZAN JIMÉNEZ LLOVERÁ","Veterinaria"],
 ["1083051182","ENDRY ALEJANDRO BERRIO VEITIA","Venta de Automóviles"],
 ["1000205536","GEARLY LINEY ESPINOSA DOMICO","Venta de instrumentos musicales"],
 ["1007317543","GEIDY JOHANA RODRIGUEZ POSADA","Eventos"],
 ["1031941668","JERONIMO GARCIA ARISTIZABAL","Venta de comics"],
 ["1002854511","JHON EDWIN RAMIREZ ARBOLEDA","Estudio de tatuajes"],
 ["1006987032","JOHAN SEBASTIAN USME GÓMEZ","Gimnasio"],
 ["1078002158","JUAN CAMILO GUTIERREZ HENAO","Restaurante"],
 ["1027941220","JUAN DAVID QUEJADA MENDOZA","Venta de videojuegos"],
 ["1000889107","JUAN PABLO BEDOYA TORRES","Consultorio odontológico"],
 ["1023374102","LUNA SOFA ISAZA MORA","Comidas rápidas"],
 ["1033182661","MIGUEL CORDOBA ACEVEDO","Institución educativa"],
 ["1017922431","SAMUEL OSORIO FRANCO","Biblioteca"]
];
let usuarios = JSON.parse(localStorage.getItem("dulceMomentoUsuarios") || "[]");
const guardarUsuarios = () => localStorage.setItem("dulceMomentoUsuarios", JSON.stringify(usuarios));
const contenedorModal = () => document.getElementById("contenidoModal");

function mostrarLogin() {
 const c=contenedorModal(); if(!c)return;
 c.innerHTML=`<div class="row justify-content-center"><div class="col-md-7 col-lg-6">
 <div class="text-center mb-4"><h4>Bienvenido a Dulce Momento</h4><p class="text-muted">Inicia sesión para continuar.</p></div>
 <form id="formLogin"><div class="mb-3"><label class="form-label" for="correoLogin">Correo electrónico</label><input class="form-control" type="email" id="correoLogin" required></div>
 <div class="mb-3"><label class="form-label" for="passwordLogin">Contraseña</label><input class="form-control" type="password" id="passwordLogin" required></div>
 <button class="btn btn-login w-100" type="submit">Iniciar sesión</button></form>
 <div class="text-center mt-3"><span class="d-block mb-2">¿No tienes cuenta?</span><button class="btn btn-outline-dark w-100" type="button" id="irRegistro">Crear una cuenta / Registrarme</button></div></div></div>`;
 document.getElementById("irRegistro").addEventListener("click",mostrarRegistro);
 document.getElementById("formLogin").addEventListener("submit",e=>{e.preventDefault();const correo=document.getElementById("correoLogin").value.trim().toLowerCase();const password=document.getElementById("passwordLogin").value;const u=usuarios.find(x=>x.correo===correo&&x.password===password);if(!u){alert("Datos incorrectos. Verifica tu cuenta o regístrate.");return;}mostrarTabla(u.nombre);});
}
function mostrarRegistro(){
 const c=contenedorModal();if(!c)return;
 c.innerHTML=`<div class="row justify-content-center"><div class="col-md-9 col-lg-7"><h4 class="text-center mb-4">Registro de usuarios</h4>
 <form id="formRegistro">
 <div class="mb-3"><label class="form-label" for="nombreRegistro">Nombre completo</label><input class="form-control" id="nombreRegistro" required></div>
 <div class="mb-3"><label class="form-label" for="documentoRegistro">Documento de identificación</label><input class="form-control" id="documentoRegistro" required></div>
 <div class="mb-3"><label class="form-label" for="correoRegistro">Correo electrónico</label><input class="form-control" type="email" id="correoRegistro" required></div>
 <div class="mb-3"><label class="form-label" for="usuarioRegistro">Usuario</label><input class="form-control" id="usuarioRegistro" required></div>
 <div class="mb-3"><label class="form-label" for="passwordRegistro">Contraseña</label><input class="form-control" type="password" id="passwordRegistro" minlength="4" required></div>
 <div class="mb-3"><label class="form-label" for="confirmarPassword">Confirmación de contraseña</label><input class="form-control" type="password" id="confirmarPassword" minlength="4" required></div>
 <button class="btn btn-login w-100" type="submit">Registrar usuario</button><button class="btn btn-outline-secondary w-100 mt-2" type="button" id="volverLogin">Volver al inicio de sesión</button></form></div></div>`;
 document.getElementById("volverLogin").addEventListener("click",mostrarLogin);
 document.getElementById("formRegistro").addEventListener("submit",e=>{e.preventDefault();const u={nombre:document.getElementById("nombreRegistro").value.trim(),documento:document.getElementById("documentoRegistro").value.trim(),correo:document.getElementById("correoRegistro").value.trim().toLowerCase(),usuario:document.getElementById("usuarioRegistro").value.trim(),password:document.getElementById("passwordRegistro").value};const confirmar=document.getElementById("confirmarPassword").value;if(u.password!==confirmar){alert("Las contraseñas no coinciden.");return;}if(usuarios.some(x=>x.documento===u.documento||x.correo===u.correo||x.usuario.toLowerCase()===u.usuario.toLowerCase())){alert("El documento, correo o usuario ya está registrado.");return;}usuarios.push(u);guardarUsuarios();alert("Registro exitoso. Ahora puedes iniciar sesión.");mostrarLogin();});
}
function escaparHTML(t){return String(t).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));}
function mostrarTabla(nombre){
 const c=contenedorModal();if(!c)return;
 c.innerHTML=`<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><div><h4 class="mb-1">Listado de aprendices</h4><p class="text-muted mb-0">Bienvenido/a, ${escaparHTML(nombre)}</p></div><span class="badge text-bg-secondary">${alumnos.length} aprendices</span></div>
 <div class="table-responsive"><table class="table table-striped table-hover align-middle"><thead class="table-dark"><tr><th>#</th><th>Documento</th><th>Nombre completo</th><th>Proyecto</th></tr></thead><tbody>${alumnos.map((a,i)=>`<tr><td>${i+1}</td><td>${a[0]}</td><td>${a[1]}</td><td>${a[2]}</td></tr>`).join("")}</tbody></table></div>
 <div class="d-flex flex-wrap gap-2 justify-content-end"><button class="btn btn-primary" id="nuevoRegistro">Registrar nuevo usuario</button><button class="btn btn-outline-secondary" id="cerrarSesion">Cerrar sesión</button></div>`;
 document.getElementById("nuevoRegistro").addEventListener("click",mostrarRegistro);document.getElementById("cerrarSesion").addEventListener("click",mostrarLogin);
}

document.addEventListener("DOMContentLoaded",()=>{
 mostrarLogin();
 const formulario=document.getElementById("formularioContacto");const mensaje=document.getElementById("mensajeFormulario");
 if(formulario)formulario.addEventListener("submit",e=>{e.preventDefault();if(!formulario.checkValidity()){formulario.reportValidity();return;}if(mensaje){mensaje.textContent="¡Gracias por escribirnos! Tu formulario fue validado correctamente.";mensaje.classList.add("visible");}formulario.reset();});
});
