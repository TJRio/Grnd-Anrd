document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('checkbox');
    const body = document.body;

    // Function to apply the theme from localStorage or default to dark
    const applyTheme = () => {
        const savedTheme = localStorage.getItem('theme') || 'dark-mode';
        if (savedTheme === 'light-mode') {
            body.classList.add('light-mode');
            themeToggle.checked = true;
        } else {
            body.classList.remove('light-mode');
            themeToggle.checked = false;
        }
    };

    // Event listener for the toggle switch
    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });

    // Apply the correct theme when the page loads
    applyTheme();
});