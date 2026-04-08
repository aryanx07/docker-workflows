document.addEventListener('DOMContentLoaded', () => {
    const statusBox = document.getElementById('backend-status');

    // Fetch data from the backend API
    fetch('http://localhost:8080/api/status')
        .then(response => response.json())
        .then(data => {
            statusBox.innerHTML = `
                <span style="color: green;">✓ ${data.message}</span><br>
                <small>Database Status: ${data.database}</small>
            `;
            statusBox.style.backgroundColor = '#d1fae5';
        })
        .catch(error => {
            statusBox.innerHTML = '<span style="color: red;">✗ Failed to connect to Backend API</span>';
            statusBox.style.backgroundColor = '#fee2e2';
            console.error('Error fetching backend:', error);
        });
});