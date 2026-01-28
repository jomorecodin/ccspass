// Supabase Client Initialization for app.js
const SUPABASE_URL = 'https://wgvezqryniyurjyeahdy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_R2KqVfTWNBYepkCFMz2Mkw_1nqPTJYQ';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener('DOMContentLoaded', async () => {
    // --- Authentication Check ---
    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) {
        window.location.href = '/index.html';
        return;
    }

    // --- Logout Functionality ---
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', async () => {
            await supabaseClient.auth.signOut();
            window.location.href = '/index.html';
        });
    }

    // --- Fetch and Render Categories ---
    const categoryCarousel = document.getElementById('category-carousel');
    if (categoryCarousel) {
        try {
            const { data: categories, error } = await supabaseClient.from('categories').select('*');
            if (error) throw error;
            if (categories) {
                categoryCarousel.innerHTML = categories.map(category => `
                    <div class="category-card" data-category-id="${category.id}">
                        <img src="${category.image_url || 'https://via.placeholder.com/80/4FD1C5/1a202c?text=CAT'}" alt="${category.name}">
                        <h4>${category.name}</h4>
                    </div>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading categories:', error.message);
        }
    }

    // --- Fetch and Render Venues ---
    const venueGrid = document.getElementById('venue-grid');
    if (venueGrid) {
        try {
            const { data: venues, error } = await supabaseClient.from('venues').select('*, categories(name)');
            if (error) throw error;
            if (venues) {
                venueGrid.innerHTML = venues.map(venue => `
                    <div class="venue-card">
                        <img src="${venue.image_url || 'https://via.placeholder.com/300x200/4FD1C5/1a202c?text=Venue'}" alt="${venue.name}">
                        <div class="venue-card-content">
                            <h3>${venue.name}</h3>
                            <p>Desde 5 créditos</p>
                            <p class="venue-category">Categoría: ${venue.categories ? venue.categories.name : 'N/A'}</p>
                        </div>
                    </div>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading venues:', error.message);
        }
    }

    // --- Set BCV Rate Placeholder ---
    const bcvRateElement = document.getElementById('bcv-rate');
    if (bcvRateElement) {
        bcvRateElement.textContent = '36.50 Bs';
    }
});