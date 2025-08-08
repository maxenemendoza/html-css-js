// Function to change portfolio section background color when project title is clicked
function changeBackgroundColor() {
    const portfolioSection = document.querySelector('.portfolio-section');
    
    // Generate a random hex color
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'); // Generate a random hex color
    
    portfolioSection.style.backgroundColor = randomColor;
}

// Contact form submission handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent the form from actually submitting
    
    // Get form data
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Validate that all fields are filled
    if (!firstName || !lastName || !email || !message) {
        alert('Please fill in all fields before submitting.');
        return;
    }
    
    // Display alert with form data
    alert(`Thank you for your message, ${firstName} ${lastName}!\n\nYour message has been received.\n\nI'll get back to you at ${email} as soon as possible!`);
    
    // Reset form after submission
    this.reset();
});

