// Dashboard JavaScript

// Check authentication
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadUserData();
});

function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'login.html';
    }
}

function loadUserData() {
    const user = getCurrentUser();
    if (user) {
        // Update user avatar
        const userAvatar = document.querySelector('.user-avatar');
        if (userAvatar && user.firstName) {
            userAvatar.textContent = user.firstName.charAt(0).toUpperCase();
        }
    }
}

function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Update profile function
function updateProfile() {
    alert('Profile update functionality would open a modal or redirect to profile settings page.');
}

// Edit profile function
function editProfile() {
    alert('Edit profile functionality would open a form to update user details.');
}

// Simple chart drawing (for demonstration - in production use Chart.js or similar)
window.addEventListener('load', function() {
    const canvas = document.getElementById('cutoffChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = 300;
        
        // Draw a simple line chart
        ctx.strokeStyle = '#4f46e5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        const data = [15000, 14500, 13800, 13200, 12500]; // Sample cut-off ranks
        const years = ['2020', '2021', '2022', '2023', '2024'];
        const width = canvas.width;
        const height = canvas.height;
        const padding = 50;
        const dataPoints = data.length;
        const xStep = (width - 2 * padding) / (dataPoints - 1);
        const yMax = Math.max(...data);
        const yMin = Math.min(...data);
        const yRange = yMax - yMin;
        
        // Draw axes
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        ctx.stroke();
        
        // Draw data line
        ctx.strokeStyle = '#4f46e5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        data.forEach((value, index) => {
            const x = padding + index * xStep;
            const y = height - padding - ((value - yMin) / yRange) * (height - 2 * padding);
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
            
            // Draw points
            ctx.fillStyle = '#4f46e5';
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw labels
            ctx.fillStyle = '#374151';
            ctx.font = '12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(years[index], x, height - padding + 20);
            ctx.fillText(value.toLocaleString(), x, y - 10);
        });
        
        ctx.strokeStyle = '#4f46e5';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Draw legend
        ctx.fillStyle = '#374151';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Cut-off Rank Trend', padding, padding - 20);
    }
});
