'use strict';

/* =========================================================
   1. MENÚ HAMBURGUESA
   ========================================================= */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');

if (hamburgerBtn && navbar && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
        const abierto = navbar.classList.toggle('active');
        hamburgerBtn.classList.toggle('active');
        hamburgerBtn.setAttribute('aria-expanded', abierto);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

/* =========================================================
   2. MODAL
   ========================================================= */
const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalClose = document.getElementById('modalClose');

function abrirModal(tarjeta) {
    const img = tarjeta.querySelector('img');
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalTitle.textContent = tarjeta.querySelector('h3').textContent;
    modalDesc.textContent = tarjeta.querySelector('p').textContent;
    modalPrice.textContent = tarjeta.querySelector('.product-info span').textContent;
    modal.classList.add('active');
}

function cerrarModal() {
    modal.classList.remove('active');
}

if (modal && modalClose) {
    document.querySelectorAll('.btn-ver-detalle').forEach((boton) => {
        boton.addEventListener('click', () => {
            abrirModal(boton.closest('.product-card'));
        });
    });

    modalClose.addEventListener('click', cerrarModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) cerrarModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') cerrarModal();
    });
}

/* =========================================================
   3. FORMULARIO
   ========================================================= */
const form = document.getElementById('form-contacto');
const responseBox = document.getElementById('form-response');

if (form && responseBox) {

    form.addEventListener('submit', async (e) => {

        e.preventDefault();

        const datos = new FormData(form);

        try {

            const respuesta = await fetch('Proceso.php', {
                method: 'POST',
                body: datos
            });

            const resultado = await respuesta.json();

            responseBox.textContent = resultado.message;
            responseBox.className = resultado.success ? 'success' : 'error';

            if (resultado.success) {
                form.reset();
            }

        } catch (error) {
            responseBox.textContent = 'No se pudo conectar con el servidor.';
            responseBox.className = 'error';
        }

    });

}