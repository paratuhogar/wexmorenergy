
        (() => {
            const params = new URLSearchParams(window.location.search);
            const channel = params.get('canal');
            const message = document.getElementById('confirmation-message');
            if (channel === 'email') {
                message.textContent = 'Confirma el envío en tu aplicación de correo. Nuestro equipo comercial revisará los datos para preparar una propuesta.';
            } else if (channel === 'whatsapp') {
                message.textContent = 'Confirma el envío en la ventana de WhatsApp que acabamos de abrir. Nuestro equipo comercial revisará los datos para preparar una propuesta.';
            }
        })();
    