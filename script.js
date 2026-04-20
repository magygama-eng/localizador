// Actualizar hora y fecha
function updateClock() {
    const now = new Date();

    // Hora
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const period = hours >= 12 ? 'PM' : 'AM';

    // Formato 12 horas
    hours = hours % 12;
    hours = hours ? hours : 12;

    document.getElementById('time').textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes}:${seconds}`;
    
    document.getElementById('period').textContent = period;

    // Fecha en español
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    const dateStr = now.toLocaleDateString('es-ES', options);
    document.getElementById('date').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
}

// Obtener ubicación usando Geolocation API
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                
                try {
                    // Usamos BigDataCloud API (gratuita y sin clave para uso básico)
                    const response = await fetch(
                        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=es`
                    );
                    
                    const data = await response.json();

                    document.getElementById('city').textContent = data.city || data.locality || "Ubicación actual";
                    document.getElementById('country').textContent = data.countryName || "";
                    
                } catch (error) {
                    console.error("Error obteniendo ubicación:", error);
                    document.getElementById('city').textContent = "Ubicación no disponible";
                }
            },
            () => {
                document.getElementById('city').textContent = "Ubicación denegada";
            }
        );
    } else {
        document.getElementById('city').textContent = "Geolocalización no soportada";
    }
}

// Inicialización
function init() {
    // Actualizar reloj cada segundo
    updateClock();
    setInterval(updateClock, 1000);

    // Obtener ubicación
    getLocation();

    // Mostrar zona horaria
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    document.getElementById('timezone').textContent = tz;
}

// Iniciar cuando cargue la página
window.onload = init;