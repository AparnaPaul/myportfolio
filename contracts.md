# API Contracts & Integration Plan

## Current State: Frontend with Mock Data

### What's Currently Mocked:
1. **Contact Form Submissions** - Stored in browser localStorage
2. **Static Content** - All portfolio data (projects, skills, experience, education) is hardcoded in components

---

## Backend Implementation Plan

### 1. MongoDB Collections

#### **contacts**
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, validated),
  message: String (required),
  timestamp: DateTime (auto-generated),
  status: String (enum: ['new', 'read', 'responded'], default: 'new'),
  ip_address: String (optional)
}
```

---

## 2. API Endpoints to Implement

### **POST /api/contact**
**Purpose:** Submit contact form

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to discuss a project..."
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Message sent successfully! I'll get back to you soon.",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "timestamp": "2025-01-15T10:30:00Z"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": "Invalid email format"
  }
}
```

**Validation Rules:**
- name: 2-100 characters, required
- email: valid email format, required
- message: 10-1000 characters, required

---

### **GET /api/contacts** (Admin endpoint - optional for now)
**Purpose:** Retrieve all contact submissions

**Response (Success - 200):**
```json
{
  "success": true,
  "count": 15,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "message": "Hello...",
      "timestamp": "2025-01-15T10:30:00Z",
      "status": "new"
    }
  ]
}
```

---

## 3. Frontend Integration Changes

### **File: /app/frontend/src/components/Contact.jsx**

**Changes Required:**

1. **Remove localStorage mock logic** (lines ~47-53)
2. **Add API call to backend**

**Current Mock Code (TO REMOVE):**
```javascript
// Store in localStorage (mock submission)
const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
submissions.push({
  ...formData,
  timestamp: new Date().toISOString()
});
localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
```

**New Backend Integration Code (TO ADD):**
```javascript
try {
  const response = await axios.post(`${BACKEND_URL}/api/contact`, formData);
  
  if (response.data.success) {
    toast({
      title: 'Message Sent!',
      description: response.data.message,
      className: 'bg-green-500/20 border-green-500/30 text-green-400'
    });
    setFormData({ name: '', email: '', message: '' });
  }
} catch (error) {
  const errorMessage = error.response?.data?.message || 'Failed to send message. Please try again.';
  toast({
    title: 'Error',
    description: errorMessage,
    variant: 'destructive'
  });
} finally {
  setIsSubmitting(false);
}
```

3. **Import axios** at top of file:
```javascript
import axios from 'axios';
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
```

---

## 4. Backend Implementation Checklist

- [ ] Create Contact model in `/app/backend/models/contact.py`
- [ ] Create contact routes in `/app/backend/routes/contact.py`
- [ ] Add validation using Pydantic models
- [ ] Add proper error handling
- [ ] Test endpoint with curl
- [ ] Integrate frontend with backend API
- [ ] Test full flow (frontend → backend → MongoDB)

---

## 5. Testing Strategy

### Backend Testing:
```bash
# Test contact submission
curl -X POST http://localhost:8001/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }'

# Test validation errors
curl -X POST http://localhost:8001/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "A",
    "email": "invalid-email",
    "message": "Too short"
  }'
```

### Frontend Testing:
1. Fill contact form with valid data → Should show success toast
2. Fill form with invalid email → Should show validation error
3. Submit empty form → Should show validation error
4. Check MongoDB to verify data is saved

---

## 6. Error Handling

### Backend Errors to Handle:
- Invalid email format
- Missing required fields
- Message too short/long
- Database connection errors
- Duplicate submissions (rate limiting - future enhancement)

### Frontend Error Display:
- Use toast notifications for all errors
- Show specific validation messages
- Clear form only on success

---

## 7. Future Enhancements (Not in Current Scope)

- Email notifications when contact form is submitted
- Admin dashboard to view/manage submissions
- Rate limiting to prevent spam
- reCAPTCHA integration
- Email service integration (SendGrid/Nodemailer)

---

## Implementation Order

1. ✅ Frontend with mock data (COMPLETED)
2. ⏳ Backend API endpoints (IN PROGRESS)
3. ⏳ Frontend-Backend integration
4. ⏳ Testing with testing agent
5. ⏳ Final verification

---

## Notes

- All routes must use `/api` prefix for proper ingress routing
- Use environment variables for configuration
- MongoDB connection already configured via MONGO_URL
- Contact form is the only dynamic feature requiring backend
