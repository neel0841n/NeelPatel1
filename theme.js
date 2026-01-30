// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = localStorage.getItem('theme');

// Check for saved theme or use system preference
if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
    document.body.classList.add('dark-theme');
    themeToggle?.classList.add('dark');
} else {
    document.body.classList.remove('dark-theme');
    themeToggle?.classList.remove('dark');
}

// Toggle theme on button click
themeToggle?.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    themeToggle.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});