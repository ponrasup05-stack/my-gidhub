// College Predictor JavaScript

// Check authentication
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    setupFormHandlers();
});

function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'login.html';
    }
}

function setupFormHandlers() {
    const predictorForm = document.getElementById('predictorForm');
    if (predictorForm) {
        predictorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            runPrediction();
        });
    }
}

// Toggle between rank and marks input
function toggleInput() {
    const inputType = document.getElementById('inputType').value;
    const rankInput = document.getElementById('rankInput');
    const marksInput = document.getElementById('marksInput');
    
    if (inputType === 'rank') {
        rankInput.style.display = 'block';
        marksInput.style.display = 'none';
        document.getElementById('rank').required = true;
        document.getElementById('marks').required = false;
    } else {
        rankInput.style.display = 'none';
        marksInput.style.display = 'block';
        document.getElementById('rank').required = false;
        document.getElementById('marks').required = true;
    }
}

// Run college prediction
function runPrediction() {
    const examType = document.getElementById('examType').value;
    const inputType = document.getElementById('inputType').value;
    const category = document.getElementById('category').value;
    const gender = document.getElementById('gender').value;
    const domicile = document.getElementById('domicile').value;
    
    let value;
    if (inputType === 'rank') {
        value = document.getElementById('rank').value;
    } else {
        value = document.getElementById('marks').value;
    }
    
    // Get preferences
    const locations = Array.from(document.querySelectorAll('input[name="location"]:checked'))
        .map(cb => cb.value);
    const branches = Array.from(document.querySelectorAll('input[name="branch"]:checked'))
        .map(cb => cb.value);
    const budget = document.getElementById('budgetRange').value;
    
    // Validate
    if (!examType || !value || !category || !gender || !domicile) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Show loading
    const submitBtn = document.querySelector('#predictorForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Predicting...';
    submitBtn.disabled = true;
    
    // Simulate API call and prediction
    setTimeout(() => {
        // Show results section
        document.getElementById('resultsSection').style.display = 'block';
        
        // Update result count
        document.getElementById('resultCount').textContent = '24';
        
        // Scroll to results
        document.getElementById('resultsSection').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        alert('Prediction completed! Found 24 matching colleges based on your criteria.');
    }, 2000);
}

// Filter results
function filterByChance(chance) {
    const rows = document.querySelectorAll('#resultsTable tbody tr');
    rows.forEach(row => {
        const badge = row.querySelector('.badge');
        if (badge) {
            const badgeText = badge.textContent.toLowerCase();
            if (badgeText === chance) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
    updateResultCount();
}

function filterByType(type) {
    const rows = document.querySelectorAll('#resultsTable tbody tr');
    rows.forEach(row => {
        const collegeName = row.querySelector('td:first-child').textContent.toLowerCase();
        if (collegeName.includes(type)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
    updateResultCount();
}

function clearFilters() {
    const rows = document.querySelectorAll('#resultsTable tbody tr');
    rows.forEach(row => {
        row.style.display = '';
    });
    updateResultCount();
}

function updateResultCount() {
    const visibleRows = document.querySelectorAll('#resultsTable tbody tr[style=""]');
    document.getElementById('resultCount').textContent = visibleRows.length;
}

// View college details
function viewDetails(collegeId) {
    const modal = document.getElementById('collegeModal');
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalCollegeName');
    
    // Sample college data (in real app, fetch from API)
    const collegeData = {
        1: {
            name: 'NIT Trichy',
            description: 'National Institute of Technology Tiruchirappalli is one of the premier engineering institutions in India.',
            ranking: 'NIRF #12',
            fees: '₹1.5 Lakhs per year',
            placement: '95% placement rate, Average package: ₹15 LPA',
            infrastructure: 'World-class facilities with 800 acres campus',
            facilities: ['Library', 'Sports Complex', 'Hostels', 'Labs', 'Cafeteria']
        }
    };
    
    const college = collegeData[collegeId] || collegeData[1];
    
    modalTitle.textContent = college.name;
    modalBody.innerHTML = `
        <div style="line-height: 1.8;">
            <p style="margin-bottom: 16px;">${college.description}</p>
            <div style="margin-bottom: 12px;"><strong>Ranking:</strong> ${college.ranking}</div>
            <div style="margin-bottom: 12px;"><strong>Fees:</strong> ${college.fees}</div>
            <div style="margin-bottom: 12px;"><strong>Placements:</strong> ${college.placement}</div>
            <div style="margin-bottom: 12px;"><strong>Infrastructure:</strong> ${college.infrastructure}</div>
            <div style="margin-top: 16px;"><strong>Key Facilities:</strong></div>
            <ul style="list-style: disc; padding-left: 24px; margin-top: 8px;">
                ${college.facilities.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>
    `;
    
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('collegeModal');
    modal.classList.remove('active');
}

// Save college to favorites
function saveCollege(collegeId) {
    alert('College saved to your favorites! You can view it in the Saved Colleges section.');
}

// Compare college
function compareCollege() {
    alert('College added to comparison list! Navigate to Course Comparator to view the comparison.');
    closeModal();
}

// Export results
function exportResults() {
    alert('Export functionality would generate a PDF report with all the predicted colleges and their details.');
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('collegeModal');
    if (e.target === modal) {
        closeModal();
    }
});
