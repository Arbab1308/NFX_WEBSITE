// Disable cached test controls without making any network requests.
const button = document.getElementById('testConnection');
if (button) {
 button.disabled = true;
 button.textContent = 'Test notifications disabled';
}
