// Supabase Client Initialization
// NOTE: The user provided 'sb_publishable_R2KqVfTWNBYepkCFMz2Mkw_1nqPTJYQ' which is not a full Anon Key.
// Using the full JWT key provided in a previous turn for functionality.
const SUPABASE_URL = 'https://wgvezqryniyurjyeahdy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_R2KqVfTWNBYepkCFMz2Mkw_1nqPTJYQ';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener('DOMContentLoaded', () => {
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // --- Tab Switching Logic ---
    tabLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior if applicable
            const tabId = link.dataset.tab;

            tabLinks.forEach(item => item.classList.remove('active'));
            tabContents.forEach(item => item.classList.remove('active'));

            link.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // --- Registration Logic ---
    if (registerForm) {
        registerForm.addEventListener('submit', async (event) => {
            event.preventDefault(); // CRITICAL: Prevent page reload

            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;

            try {
                const { data, error } = await supabaseClient.auth.signUp({ email, password });

                if (error) {
                    alert('Error en el registro: ' + error.message);
                } else {
                    alert('¡Registro exitoso! Hemos enviado un enlace de confirmación a tu correo electrónico.');
                    // Optionally switch to login tab after successful registration
                    document.querySelector('.tab-link[data-tab="login"]').click();
                    registerForm.reset(); // Clear the form
                }
            } catch (error) {
                alert('Ocurrió un error inesperado durante el registro: ' + error.message);
            }
        });
    }


    // --- Login Logic ---
    if (loginForm) {
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault(); // CRITICAL: Prevent page reload

            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            try {
                const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

                if (error) {
                    if (error.message.includes('Invalid login credentials')) {
                        alert('Email o contraseña inválidos. Por favor, intenta de nuevo.');
                    } else {
                        alert('Ocurrió un error: ' + error.message);
                    }
                } else {
                    // Check if the user is truly logged in before redirecting
                    const { data: { user } } = await supabaseClient.auth.getUser();
                    if (user) {
                         window.location.href = '/app.html';
                    } else {
                        alert('Inicio de sesión fallido, por favor, verifica tu correo electrónico y contraseña.');
                    }
                }
            } catch (error) {
                alert('Ocurrió un error inesperado durante el inicio de sesión: ' + error.message);
            }
        });
    }

    // --- Session Check (Optional, for redirecting if already logged in) ---
    // This is useful if a user accesses index.html directly but is already logged in.
    async function checkUserSession() {
        const { data: { user } } = await supabaseClient.auth.getUser();
        if (user) {
            window.location.href = '/app.html';
        }
    }
    checkUserSession();

});