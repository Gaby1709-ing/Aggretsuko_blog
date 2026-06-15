document.addEventListener("DOMContentLoaded", () => {
    // 1.el HTML del modal 
    const modalHTML = `
    <div id="modalPerfil" class="modal-overlay">
        <div class="modal-content">
            <div class="modal-header-profile">
                <div class="profile-avatar-large"><i class="fa-regular fa-user"></i></div>
                <div class="profile-header-text">
                    <h2>Mi Perfil</h2>
                    <p>Fanático de Aggretsuko</p>
                </div>
                <button id="btnCerrarModal" class="btn-cerrar-modal">&times;</button>
            </div>
            <div class="modal-body-profile">
                <div class="profile-info-card">
                    <h3>Información Personal</h3>
                    <p class="subtitle-card">Tus datos como miembro de la comunidad</p>
                    <div class="info-grid">
                        <div><span class="label">Nombre de usuario</span><span class="value">TRUSH-SAMA079</span></div>
                        <div><span class="label">Miembro desde</span><span class="value">Enero 2026</span></div>
                    </div>
                    <div class="info-email">
                        <span class="label">Email</span><span class="value">kunkil2918@gmail.com</span>
                    </div>
                    <div class="profile-stats">
                        <div class="stat-item">
                            <i class="fa-solid fa-heart icon-heart"></i>
                            <div><span class="stat-number">0</span><span class="stat-label">Me gusta recibidos</span></div>
                        </div>
                        <div class="stat-item">
                            <i class="fa-regular fa-image icon-image"></i>
                            <div><span class="stat-number">0</span><span class="stat-label">Fanarts publicados</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // 2. Capturar los elementos creados
    const btnPerfil = document.getElementById('btnPerfil');
    const modalPerfil = document.getElementById('modalPerfil');
    const btnCerrarModal = document.getElementById('btnCerrarModal');

    // 3. Lógica para abrir y cerrar 
    if (btnPerfil && modalPerfil && btnCerrarModal) {
        btnPerfil.addEventListener('click', () => {
            modalPerfil.classList.add('mostrar');
        });

        btnCerrarModal.addEventListener('click', () => {
            modalPerfil.classList.remove('mostrar');
        });

        window.addEventListener('click', (e) => {
            if (e.target === modalPerfil) {
                modalPerfil.classList.remove('remove');
                modalPerfil.classList.remove('mostrar');
            }
        });
    }
});

// abrir  fanarts de forma dinámica
function abrirModalFanart(rutaImg, titulo, artista, fecha, descripcion, linkRedSocial) {
    // Asignar los valores 
    document.getElementById('modalFanartImg').src = rutaImg;
    document.getElementById('modalArtistBadge').innerText = artista;
    document.getElementById('modalFanartTitle').innerText = titulo;
    document.getElementById('modalArtistName').innerText = artista;
    document.getElementById('modalFanartDate').innerText = fecha;
    document.getElementById('modalFanartDesc').innerText = descripcion;
    document.getElementById('modalArtistLink').href = linkRedSocial;

    const modal = document.getElementById('customModalFanart');
    modal.style.display = 'flex';
}

// Función para cerrar
function cerrarModalFanart() {
    const modal = document.getElementById('customModalFanart');
    modal.style.display = 'none';
}

// Cerrar si se hace clic fuera de la caja blanca
window.onclick = function(event) {
    const modal = document.getElementById('customModalFanart');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}