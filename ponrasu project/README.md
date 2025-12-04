# 🎓 Career Analysis Portal

A modern, responsive web application designed to help students make data-driven academic decisions by comparing colleges and courses based on their marks or ranks.

## ✨ Features

### 1. **Authentication System**
- ✅ Secure Login & Signup with email/phone
- ✅ Password strength validation
- ✅ OAuth integration UI (Google, Facebook)
- ✅ Forgot Password / Reset Password flow
- ✅ Role-based access (Student, Admin, Counselor)

### 2. **Student Dashboard**
- ✅ Personalized recommendations
- ✅ Profile management
- ✅ Quick access to predictions and comparisons
- ✅ Activity tracking
- ✅ Historical cut-off trends visualization
- ✅ Saved colleges management

### 3. **College Predictor**
- ✅ Input marks or rank
- ✅ Multiple exam types (JEE, NEET, State Exams)
- ✅ Category and gender-based filtering
- ✅ Location and branch preferences
- ✅ Budget range filtering
- ✅ Admission chance indicators (High/Medium/Low)
- ✅ Detailed college information
- ✅ Save favorites and compare

### 4. **Course Comparator**
- ✅ Side-by-side comparison of up to 3 colleges
- ✅ Comprehensive metrics:
  - Fees comparison
  - Cut-off trends
  - Placement statistics
  - Infrastructure ratings
  - Faculty ratings
  - ROI analysis
  - Career path outcomes
- ✅ Interactive charts and visualizations
- ✅ Export comparison reports

### 5. **Admin Panel**
- ✅ User management (CRUD operations)
- ✅ College and course data management
- ✅ Cut-off data upload (CSV/Excel)
- ✅ Placement data management
- ✅ Prediction algorithm settings
- ✅ System reports and analytics
- ✅ Real-time statistics dashboard

### 6. **UI/UX Features**
- ✅ Clean, modern, student-friendly interface
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Interactive charts and comparison tables
- ✅ Smooth animations and transitions
- ✅ Intuitive navigation
- ✅ Professional color scheme
- ✅ Accessible design

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required (runs locally)

### Installation

1. **Clone or download the project files**
   ```
   All files are in the "ponrasu project" folder
   ```

2. **Open the project**
   - Navigate to the project folder
   - Open `index.html` in your web browser

3. **Start exploring!**
   - Landing page: `index.html`
   - Login: `login.html`
   - Sign up: `signup.html`
   - Dashboard: `dashboard.html` (requires login)
   - College Predictor: `predictor.html` (requires login)
   - Course Comparator: `comparator.html` (requires login)
   - Admin Panel: `admin.html` (requires login)

## 📁 Project Structure

```
ponrasu project/
│
├── index.html              # Landing page
├── login.html              # Login page
├── signup.html             # Sign up page
├── forgot-password.html    # Password reset page
├── dashboard.html          # Student dashboard
├── predictor.html          # College predictor tool
├── comparator.html         # Course comparator tool
├── admin.html              # Admin panel
│
├── styles.css              # Main stylesheet
│
├── app.js                  # Main application logic
├── auth.js                 # Authentication functions
├── dashboard.js            # Dashboard functionality
├── predictor.js            # Predictor tool logic
├── comparator.js           # Comparator tool logic
├── admin.js                # Admin panel functions
│
└── README.md               # This file
```

## 🎨 Design Features

### Color Scheme
- **Primary:** Gradient purple (#667eea to #764ba2)
- **Accent:** Indigo (#4f46e5)
- **Success:** Green (#10b981)
- **Warning:** Orange (#f59e0b)
- **Danger:** Red (#ef4444)

### Typography
- **Font Family:** System fonts (Apple System, Segoe UI, Roboto)
- **Responsive sizing:** Adapts to screen size

### Components
- Modern cards with shadows
- Interactive buttons with hover effects
- Responsive tables
- Modal dialogs
- Form validations
- Charts and visualizations
- Badges and tags
- Alert notifications

## 🔐 Security Features

### Implemented
- Password strength validation
- Client-side input validation
- XSS prevention (proper escaping)
- Secure form handling

### Production Recommendations
For a production deployment, implement:
- **Backend API:** Node.js, Python (Django/Flask), or Java (Spring Boot)
- **Database:** PostgreSQL, MongoDB, or MySQL
- **Authentication:** JWT tokens, OAuth 2.0
- **Password Hashing:** bcrypt or Argon2
- **HTTPS:** SSL/TLS certificates
- **Rate Limiting:** Prevent brute force attacks
- **CSRF Protection:** Token-based validation
- **Input Sanitization:** Server-side validation
- **Session Management:** Secure session handling

## 📊 Data Architecture

### Database Schema (Recommended)

#### Users Table
```sql
- id (primary key)
- email (unique)
- phone (unique)
- password_hash
- first_name
- last_name
- role (student/counselor/admin)
- created_at
- last_login
```

#### Colleges Table
```sql
- id (primary key)
- name
- location
- state
- ranking
- infrastructure_rating
- established_year
- campus_size
```

#### Courses Table
```sql
- id (primary key)
- college_id (foreign key)
- name
- branch
- duration
- fees_per_year
- total_seats
```

#### Cutoffs Table
```sql
- id (primary key)
- college_id (foreign key)
- course_id (foreign key)
- year
- exam_type
- category
- cutoff_rank
- cutoff_marks
```

#### Placements Table
```sql
- id (primary key)
- college_id (foreign key)
- course_id (foreign key)
- year
- avg_package
- highest_package
- placement_rate
- top_recruiters
```

## 🛠️ Technology Stack

### Frontend
- **HTML5:** Semantic markup
- **CSS3:** Modern styling with flexbox and grid
- **JavaScript (ES6+):** Interactive functionality
- **Canvas API:** Chart rendering

### Recommended Backend Stack
- **API Framework:** Express.js, Django REST, Spring Boot
- **Database:** PostgreSQL with proper indexing
- **Authentication:** JWT + OAuth 2.0
- **File Storage:** AWS S3 or similar
- **Caching:** Redis for performance
- **Search:** Elasticsearch for fast queries

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Usage Guide

### For Students

1. **Sign Up**
   - Create account with email/phone
   - Choose "Student" role
   - Complete profile

2. **Use College Predictor**
   - Enter your exam details
   - Input marks or rank
   - Set preferences (location, branch, budget)
   - Get personalized recommendations

3. **Compare Courses**
   - Select colleges and courses
   - View detailed comparison
   - Analyze fees, placements, ROI
   - Make informed decisions

4. **Track Progress**
   - Save favorite colleges
   - View historical data
   - Monitor cut-off trends

### For Admins

1. **Manage Users**
   - Add, edit, or remove users
   - Monitor user activity
   - Handle support requests

2. **Update Data**
   - Upload cut-off lists
   - Update placement statistics
   - Add new colleges/courses

3. **Configure Algorithms**
   - Adjust prediction weights
   - Set accuracy thresholds
   - Monitor system performance

4. **Generate Reports**
   - View analytics
   - Export system reports
   - Track usage patterns

## 🔄 Future Enhancements

### Planned Features
- [ ] Real-time notifications
- [ ] Mobile app (React Native / Flutter)
- [ ] AI-powered career counseling chatbot
- [ ] Video consultations with counselors
- [ ] College virtual tours
- [ ] Scholarship finder
- [ ] Exam preparation resources
- [ ] Alumni networking
- [ ] Application tracking
- [ ] Document management
- [ ] Payment gateway integration
- [ ] Multi-language support

### Performance Optimizations
- [ ] Implement lazy loading
- [ ] Add service workers (PWA)
- [ ] Optimize images
- [ ] Code splitting
- [ ] CDN integration
- [ ] Database query optimization

## 📞 Support

For issues, questions, or suggestions:
- **Email:** support@careerportal.com
- **Phone:** +91 1234567890

## 📄 License

This project is created for educational purposes. All rights reserved.

## 👥 Credits

Developed with ❤️ for students seeking the best academic opportunities.

---

## 🚀 Quick Start Commands

```bash
# Simply open in browser
1. Navigate to project folder
2. Double-click index.html
3. Start exploring!

# Or use Live Server (VS Code)
1. Install Live Server extension
2. Right-click index.html
3. Select "Open with Live Server"
```

## 📝 Notes

- **Local Storage:** Currently uses browser localStorage for demo purposes
- **Sample Data:** All college/course data is sample data for demonstration
- **OAuth:** OAuth buttons are UI-only; actual implementation requires backend
- **Charts:** Charts are drawn using Canvas API (basic implementation)
- **For Production:** Replace localStorage with proper backend API

---

**Happy Learning! 🎓**
