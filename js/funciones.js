// INICIALIZAR COMPONENTES CUANDO CARGUE LA PÁGINA
document.addEventListener('DOMContentLoaded', function() {

    // ACTIVAR MODALES
    var modales = document.querySelectorAll('.modal');
    M.Modal.init(modales);

    // ACTIVAR MENÚ LATERAL PARA CELULARES
    var menus = document.querySelectorAll('.sidenav');
    M.Sidenav.init(menus);


    // ACTIVAR CARRUSEL
    var carruseles = document.querySelectorAll('.carousel');

    M.Carousel.init(carruseles, {
        duration: 200,
        dist: -100,
        shift: 0,
        padding: 0,
        numVisible: 5,
        indicators: true
    });


    // FORMULARIO DE REGISTRO
    var formularioRegistro = document.getElementById('formularioRegistro');

    if (formularioRegistro) {

        formularioRegistro.addEventListener('submit', function(event) {

            event.preventDefault();

            var nombre = document.getElementById('nombreCompleto').value.trim();
            var documento = document.getElementById('documento').value.trim();
            var correo = document.getElementById('correoRegistro').value.trim();
            var usuario = document.getElementById('usuario').value.trim();
            var contrasena = document.getElementById('contrasena').value;
            var confirmar = document.getElementById('confirmarContrasena').value;

            // COMPROBAR QUE LAS CONTRASEÑAS COINCIDAN
            if (contrasena !== confirmar) {
                M.toast({html: 'Las contraseñas no coinciden'});
                return;
            }

            // OBTENER USUARIOS REGISTRADOS
            var usuarios = JSON.parse(localStorage.getItem('usuariosNexus')) || [];

            // COMPROBAR SI EL USUARIO YA EXISTE
            var usuarioExiste = usuarios.some(function(persona) {
                return persona.usuario.toLowerCase() === usuario.toLowerCase();
            });

            if (usuarioExiste) {
                M.toast({html: 'Este nombre de usuario ya está registrado'});
                return;
            }

            // GUARDAR NUEVO USUARIO
            var nuevoUsuario = {
                nombre: nombre,
                documento: documento,
                correo: correo,
                usuario: usuario,
                contrasena: contrasena
            };

            usuarios.push(nuevoUsuario);

            localStorage.setItem('usuariosNexus', JSON.stringify(usuarios));

            M.toast({html: '¡Registro realizado correctamente!'});

            formularioRegistro.reset();

            // REGRESAR AL INICIO
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 1500);

        });

    }


    // FORMULARIO DE INICIO DE SESIÓN
    var formularioLogin = document.getElementById('formularioLogin');

    if (formularioLogin) {

        formularioLogin.addEventListener('submit', function(event) {

            event.preventDefault();

            var usuario = document.getElementById('usuarioLogin').value.trim();
            var contrasena = document.getElementById('contrasenaLogin').value;

            // OBTENER USUARIOS REGISTRADOS
            var usuarios = JSON.parse(localStorage.getItem('usuariosNexus')) || [];

            // BUSCAR USUARIO Y CONTRASEÑA
            var usuarioEncontrado = usuarios.find(function(persona) {
                return persona.usuario.toLowerCase() === usuario.toLowerCase()
                    && persona.contrasena === contrasena;
            });

            if (usuarioEncontrado) {

                M.toast({html: '¡Bienvenido a NEXUS GYM!'});

                // CERRAR MODAL
                var modal = M.Modal.getInstance(document.getElementById('login'));
                modal.close();

                // MOSTRAR TABLA DE APRENDICES
                var listado = document.getElementById('listadoAprendices');

                if (listado) {
                    listado.style.display = 'block';
                    listado.scrollIntoView({behavior: 'smooth'});
                }

                // OCULTAR PRESENTACIÓN PRINCIPAL
                var inicio = document.querySelector('.hero-nexus');

                if (inicio) {
                    inicio.style.display = 'none';
                }

                formularioLogin.reset();

            } else {

                M.toast({html: 'Usuario o contraseña incorrectos'});

            }

        });

    }

});