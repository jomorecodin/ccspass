document.addEventListener('DOMContentLoaded', () => {
    const paymentTabs = document.querySelectorAll('.payment-tab');
    const paymentForms = document.querySelectorAll('.payment-form');

    paymentTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Actualizar pestañas
            paymentTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const targetFormId = `form-${tab.dataset.form}`;

            // Actualizar formularios
            paymentForms.forEach(form => {
                if (form.id === targetFormId) {
                    form.classList.remove('hidden');
                } else {
                    form.classList.add('hidden');
                }
            });
        });
    });

    // --- Validación de Formularios de Pago ---
    paymentForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            // Validar solo los inputs dentro del form actual
            const inputs = form.querySelectorAll('input[required]');
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    // Visual feedback for invalid fields
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = ''; // Revert to default
                }
            });

            if (isValid) {
                alert('Formulario válido. Procesando pago...');
                // In a real application, you would integrate with a payment gateway here.
                // For now, we can just show a success message.
            } else {
                alert('Por favor, completa todos los campos requeridos.');
            }
        });
    });
});
