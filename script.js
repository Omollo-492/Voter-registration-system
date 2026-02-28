// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded, initializing script...');
    
    // Get the form and message elements
    const form = document.getElementById('registrationForm');
    const formMessage = document.getElementById('formMessage');
    
    if (!form) {
        console.error('Form not found! Check the form ID.');
        return;
    }
    
    // Add submit event listener to the form
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        console.log('Form submitted!');
        
        // Get form data
        const fullName = document.getElementById('full_name').value;
        const idNumber = document.getElementById('id_number').value;
        
        // Basic validation
        if (!fullName || !idNumber) {
            formMessage.innerHTML = "<p style='color: red;'>Please fill in all fields.</p>";
            return;
        }
        
        // Show loading message
        formMessage.innerHTML = "<p style='color: blue;'>Registering voter...</p>";
        
        // Create form data
        const formData = new FormData();
        formData.append('full_name', fullName);
        formData.append('id_number', idNumber);
        
        // Send data to server
        fetch('register.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            console.log('Response received');
            return response.text();
        })
        .then(data => {
            console.log('Data:', data);
            formMessage.innerHTML = data;
            
            // If successful, clear form and reload voters
            if (data.includes('successfully')) {
                form.reset();
                loadVoters();
            }
        })
        .catch(error => {
            console.error('Error:', error);
            formMessage.innerHTML = "<p style='color: red;'>Network error. Check console for details.</p>";
        });
    });
    
    // Load voters when page loads
    loadVoters();
});

// Function to load voters
function loadVoters() {
    console.log('Loading voters...');
    
    fetch('get_voters.php')
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        const votersList = document.getElementById('votersList');
        
        if (!votersList) {
            console.error('Voters list element not found!');
            return;
        }
        
        if (data.error) {
            votersList.innerHTML = `<p style="color: red;">Error: ${data.error}</p>`;
            return;
        }
        
        if (data.length === 0) {
            votersList.innerHTML = '<p>No voters registered yet.</p>';
            return;
        }
        
        // Create HTML for each voter
        const votersHTML = data.map(voter => `
            <div class="voter-item">
                <strong>${voter.full_name}</strong> (ID: ${voter.id_number})<br>
                <small>Registered on: ${new Date(voter.registration_date).toLocaleString()}</small>
            </div>
        `).join('');
        
        votersList.innerHTML = votersHTML;
        console.log('Voters loaded successfully');
    })
    .catch(error => {
        console.error('Error loading voters:', error);
        const votersList = document.getElementById('votersList');
        if (votersList) {
            votersList.innerHTML = '<p style="color: red;">Failed to load voters. Check console.</p>';
        }
    });
}