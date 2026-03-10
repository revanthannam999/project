/* 
  Smart Movie Ticket Reservation System
  Main Script
*/

document.addEventListener('DOMContentLoaded', () => {
    console.log('Smart Movie Ticket system initialized.');

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form Handling (General)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(bookingForm);
            const bookingDetails = Object.fromEntries(formData.entries());

            // Show confirmation UI
            showConfirmation(bookingDetails);
        });
    }
});

function showConfirmation(details) {
    const main = document.querySelector('main');
    const confirmationHTML = `
        <div class="container" style="padding: 100px 0;">
            <div style="background: var(--card-bg); padding: 50px; border-radius: 20px; text-align: center; border: 2px solid var(--primary-color);">
                <h2 style="color: var(--primary-color); margin-bottom: 20px;">Booking Confirmed!</h2>
                <div style="text-align: left; max-width: 400px; margin: 0 auto; background: rgba(0,0,0,0.3); padding: 20px; border-radius: 10px;">
                    <p><strong>Name:</strong> ${details.userName}</p>
                    <p><strong>Movie:</strong> ${details.movieName}</p>
                    <p><strong>Theater:</strong> ${details.theater}</p>
                    <p><strong>Date:</strong> ${details.date}</p>
                    <p><strong>Time:</strong> ${details.time}</p>
                    <p><strong>Tickets:</strong> ${details.tickets}</p>
                </div>
                <button class="btn btn-primary" onclick="window.location.href='index.html'" style="margin-top: 30px;">Back to Home</button>
            </div>
        </div>
    `;
    main.innerHTML = confirmationHTML;
}
