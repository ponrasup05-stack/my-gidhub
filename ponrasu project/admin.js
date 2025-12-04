// Admin Panel JavaScript

// Check authentication and admin role
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    setupFormHandlers();
});

function checkAdminAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    const userData = JSON.parse(user);
    // In real app, check if user has admin role
    // For demo, we'll allow access
}

function setupFormHandlers() {
    // Cut-off upload form
    const cutoffForm = document.getElementById('cutoffUploadForm');
    if (cutoffForm) {
        cutoffForm.addEventListener('submit', function(e) {
            e.preventDefault();
            uploadCutoffData();
        });
    }
    
    // Placement form
    const placementForm = document.getElementById('placementForm');
    if (placementForm) {
        placementForm.addEventListener('submit', function(e) {
            e.preventDefault();
            savePlacementData();
        });
    }
    
    // Algorithm form
    const algorithmForm = document.getElementById('algorithmForm');
    if (algorithmForm) {
        algorithmForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateAlgorithmSettings();
        });
    }
}

// User Management Functions
function filterUsers(type) {
    alert(`Filtering users by: ${type}`);
    // In real app, this would filter the user table
}

function addNewUser() {
    alert('Add New User form would open here with fields for:\n- Name\n- Email\n- Phone\n- Role\n- Password');
}

function editUser(userId) {
    alert(`Edit user #${userId} - This would open a form with the user's current data for editing.`);
}

function deleteUser(userId) {
    if (confirm(`Are you sure you want to delete user #${userId}? This action cannot be undone.`)) {
        alert(`User #${userId} has been deleted.`);
        // In real app, make API call to delete user
    }
}

// College Management Functions
function addCollege() {
    alert('Add New College form would open with fields for:\n- College Name\n- Location\n- Courses\n- Fees\n- Cut-offs\n- Placement Data\n- Infrastructure Details');
}

function viewCollege(collegeId) {
    alert(`Viewing detailed information for college #${collegeId}`);
}

function editCollege(collegeId) {
    alert(`Edit college #${collegeId} - Form would open with all college details for editing.`);
}

// Data Upload Functions
function uploadCutoffData() {
    const year = document.getElementById('cutoffYear').value;
    const examType = document.getElementById('examType').value;
    const file = document.getElementById('cutoffFile').files[0];
    
    if (!year || !examType || !file) {
        alert('Please fill in all fields and select a file');
        return;
    }
    
    // Show loading
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ Uploading...';
    btn.disabled = true;
    
    // Simulate file upload
    setTimeout(() => {
        alert(`Cut-off data uploaded successfully!\n\nYear: ${year}\nExam: ${examType}\nFile: ${file.name}\n\nData is being processed and will be available shortly.`);
        
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Reset form
        document.getElementById('cutoffUploadForm').reset();
    }, 2000);
}

function savePlacementData() {
    const college = document.getElementById('placementCollege').value;
    const year = document.getElementById('placementYear').value;
    const avgPackage = document.getElementById('avgPackage').value;
    const highestPackage = document.getElementById('highestPackage').value;
    const placementRate = document.getElementById('placementRate').value;
    const recruiters = document.getElementById('topRecruiters').value;
    
    if (!college || !year || !avgPackage || !highestPackage || !placementRate || !recruiters) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Show loading
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ Saving...';
    btn.disabled = true;
    
    // Simulate save
    setTimeout(() => {
        alert(`Placement data saved successfully!\n\nCollege: ${college}\nYear: ${year}\nAvg Package: ₹${avgPackage} LPA\nHighest: ₹${highestPackage} LPA\nPlacement Rate: ${placementRate}%`);
        
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Reset form
        document.getElementById('placementForm').reset();
    }, 1500);
}

// Algorithm Settings
function updateAlgorithmSettings() {
    const model = document.getElementById('predictionModel').value;
    const threshold = document.getElementById('accuracyThreshold').value;
    const dataYears = document.getElementById('dataYears').value;
    
    // Show loading
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ Updating...';
    btn.disabled = true;
    
    // Simulate update
    setTimeout(() => {
        alert(`Algorithm settings updated successfully!\n\nModel: ${model}\nAccuracy Threshold: ${threshold}%\nData Years: ${dataYears}`);
        
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 1500);
}

// Generate Report
function generateReport() {
    alert('Generating comprehensive system report...\n\nReport will include:\n- User statistics\n- Prediction accuracy\n- System performance\n- Data quality metrics\n- Usage patterns\n\nReport will be available for download shortly.');
    
    // Simulate report generation
    setTimeout(() => {
        alert('Report generated successfully! Download link has been sent to your email.');
    }, 2000);
}
