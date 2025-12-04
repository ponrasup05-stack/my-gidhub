// Course Comparator JavaScript

// Check authentication
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
});

function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'login.html';
    }
}

// Load courses based on selected college
function loadCourses(selectNumber) {
    const collegeSelect = document.getElementById('college' + selectNumber);
    const courseSelect = document.getElementById('course' + selectNumber);
    
    if (collegeSelect && courseSelect) {
        const selectedCollege = collegeSelect.value;
        
        // In real app, fetch courses from API based on college
        // For now, just enable the course dropdown
        if (selectedCollege) {
            courseSelect.disabled = false;
        } else {
            courseSelect.disabled = true;
        }
    }
}

// Compare colleges
function compareColleges() {
    const college1 = document.getElementById('college1').value;
    const course1 = document.getElementById('course1').value;
    const college2 = document.getElementById('college2').value;
    const course2 = document.getElementById('course2').value;
    
    // Validate
    if (!college1 || !course1 || !college2 || !course2) {
        alert('Please select at least two colleges and courses to compare');
        return;
    }
    
    // Show loading
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ Comparing...';
    btn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show comparison results
        document.getElementById('comparisonResults').style.display = 'block';
        
        // Scroll to results
        document.getElementById('comparisonResults').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Reset button
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Draw charts
        drawCharts();
        
        alert('Comparison completed successfully!');
    }, 1500);
}

// Clear comparison
function clearComparison() {
    document.getElementById('college1').value = '';
    document.getElementById('course1').value = '';
    document.getElementById('college2').value = '';
    document.getElementById('course2').value = '';
    document.getElementById('college3').value = '';
    document.getElementById('course3').value = '';
    
    document.getElementById('comparisonResults').style.display = 'none';
}

// Export comparison
function exportComparison() {
    alert('Export functionality would generate a detailed PDF comparison report with all metrics, charts, and insights.');
}

// Draw comparison charts
function drawCharts() {
    drawCutoffChart();
    drawPlacementChart();
}

function drawCutoffChart() {
    const canvas = document.getElementById('cutoffChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = 300;
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    // Sample data for three colleges
    const years = ['2020', '2021', '2022', '2023', '2024'];
    const colleges = [
        { name: 'NIT Trichy', color: '#4f46e5', data: [15000, 14500, 13800, 13200, 12000] },
        { name: 'IIIT Delhi', color: '#06b6d4', data: [14500, 14000, 13000, 12500, 11500] },
        { name: 'BITS Pilani', color: '#10b981', data: [11000, 10500, 9800, 9200, 8500] }
    ];
    
    const yMax = Math.max(...colleges.flatMap(c => c.data));
    const yMin = Math.min(...colleges.flatMap(c => c.data));
    const yRange = yMax - yMin;
    const xStep = (width - 2 * padding) / (years.length - 1);
    
    // Draw axes
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Draw year labels
    ctx.fillStyle = '#374151';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    years.forEach((year, index) => {
        const x = padding + index * xStep;
        ctx.fillText(year, x, height - padding + 20);
    });
    
    // Draw lines for each college
    colleges.forEach(college => {
        ctx.strokeStyle = college.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        college.data.forEach((value, index) => {
            const x = padding + index * xStep;
            const y = height - padding - ((value - yMin) / yRange) * (height - 2 * padding);
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
            
            // Draw points
            ctx.fillStyle = college.color;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        });
        
        ctx.strokeStyle = college.color;
        ctx.stroke();
    });
    
    // Draw legend
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'left';
    let legendX = padding;
    let legendY = 30;
    
    colleges.forEach((college, index) => {
        ctx.fillStyle = college.color;
        ctx.fillRect(legendX, legendY, 15, 15);
        ctx.fillStyle = '#374151';
        ctx.fillText(college.name, legendX + 20, legendY + 12);
        legendX += 150;
    });
}

function drawPlacementChart() {
    const canvas = document.getElementById('placementChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = 300;
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    // Sample placement data
    const years = ['2020', '2021', '2022', '2023', '2024'];
    const colleges = [
        { name: 'NIT Trichy', color: '#4f46e5', data: [12, 13, 14, 14.5, 15] },
        { name: 'IIIT Delhi', color: '#06b6d4', data: [13, 14, 15.5, 17, 18] },
        { name: 'BITS Pilani', color: '#10b981', data: [12.5, 13.5, 14.5, 15.5, 16] }
    ];
    
    const yMax = Math.max(...colleges.flatMap(c => c.data));
    const yMin = Math.min(...colleges.flatMap(c => c.data));
    const yRange = yMax - yMin;
    const xStep = (width - 2 * padding) / (years.length - 1);
    
    // Draw axes
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Draw year labels
    ctx.fillStyle = '#374151';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    years.forEach((year, index) => {
        const x = padding + index * xStep;
        ctx.fillText(year, x, height - padding + 20);
    });
    
    // Draw bars for each college
    const barWidth = (xStep - 20) / colleges.length;
    
    colleges.forEach((college, collegeIndex) => {
        ctx.fillStyle = college.color;
        
        college.data.forEach((value, yearIndex) => {
            const x = padding + yearIndex * xStep - xStep/2 + collegeIndex * barWidth + 10;
            const barHeight = ((value - yMin) / yRange) * (height - 2 * padding);
            const y = height - padding - barHeight;
            
            ctx.fillRect(x, y, barWidth - 5, barHeight);
            
            // Draw value on top of bar
            ctx.fillStyle = '#374151';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(value + 'L', x + barWidth/2 - 2.5, y - 5);
            ctx.fillStyle = college.color;
        });
    });
    
    // Draw legend
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'left';
    let legendX = padding;
    let legendY = 30;
    
    colleges.forEach((college, index) => {
        ctx.fillStyle = college.color;
        ctx.fillRect(legendX, legendY, 15, 15);
        ctx.fillStyle = '#374151';
        ctx.fillText(college.name, legendX + 20, legendY + 12);
        legendX += 150;
    });
    
    // Y-axis label
    ctx.save();
    ctx.translate(20, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.textAlign = 'center';
    ctx.fillText('Average Package (LPA)', 0, 0);
    ctx.restore();
}
