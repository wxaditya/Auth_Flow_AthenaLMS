# Details
Submitted By : Aditya nayak

# Authentication & Profile Application

A complete authentication flow with registration, login, and profile management using HTML, CSS, and JavaScript. Integrated with the MegaKart e-commerce API.

## Features

### ✨ Authentication
- **User Registration**: Create new accounts with validation
- **User Login**: Secure login with JWT token management
- **Token Storage**: Secure token storage in localStorage
- **Logout**: Clear session and redirect to login

### 🔐 Security
- Form validation (email, password strength, etc.)
- JWT token-based authentication
- Protected routes (profile access requires authentication)
- Automatic redirect for unauthenticated users

### 👤 Profile Management
- Fetch and display user profile information
- User avatar with initials
- Display user details (name, email, role, member since)
- Protected profile route

### 🎨 User Experience
- Responsive design (mobile, tablet, desktop)
- Loading states with spinners
- Real-time form validation
- Clear error messages
- Success notifications
- Smooth page transitions

## Project Structure

```
AuthProject_Athena/
├── index.html       # HTML structure with all pages
├── styles.css       # Responsive styling
├── script.js        # JavaScript logic and API integration
└── README.md        # Documentation
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required (vanilla HTML, CSS, JavaScript)

### Installation

1. Open the project folder in your preferred code editor
2. Open `index.html` in a web browser (or use Live Server extension)

### Running the Application

**Option 1: Using Live Server (VS Code)**
1. Install the Live Server extension
2. Right-click on `index.html` and select "Open with Live Server"

**Option 2: Direct File Opening**
1. Double-click `index.html` to open in default browser

**Option 3: Python HTTP Server**
```bash
python -m http.server 8000
# Then visit http://localhost:8000
```

## API Integration

### Base URL
```
https://e-commerce-mega-kart.vercel.app/api/users
```

### Endpoints

#### 1. Register User
```
POST /register
Content-Type: application/json

{
  "name": "string",
  "email": "string",
  "password": "string"
}

Response:
{
  "user": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "role": "customer"
  },
  "token": "JWT_TOKEN"
}
```

#### 2. Login User
```
POST /login
Content-Type: application/json

{
  "email": "string",
  "password": "string"
}

Response:
{
  "user": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "role": "customer"
  },
  "token": "JWT_TOKEN"
}
```

#### 3. Get Profile (Protected)
```
GET /profile
Authorization: Bearer <token>

Response:
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "role": "customer",
  "createdAt": "ISO8601_DATE",
  "updatedAt": "ISO8601_DATE"
}
```

## Form Validation Rules

### Register Form
| Field | Rules |
|-------|-------|
| Name | Required, must not be empty |
| Email | Required, must be valid email format |
| Password | Required, minimum 6 characters |
| Confirm Password | Required, must match password field |

### Login Form
| Field | Rules |
|-------|-------|
| Email | Required, must be valid email format |
| Password | Required |

## Token Management

### Storage
- JWT tokens are stored in `localStorage` under key `token`
- User data is stored in `localStorage` under key `user`

### Usage
- Tokens are automatically sent in the `Authorization` header for protected requests
- Format: `Authorization: Bearer <token>`

### Logout
- Removes token from localStorage
- Redirects to login page
- Clears all form data

## Features in Detail

### 1. Real-time Form Validation
- Email validation on blur
- Password strength checking on blur
- Confirm password matching on blur
- Clear error messages displayed below each field

### 2. Error Handling
- Network error handling
- API error messages displayed to users
- Form-level error alerts
- Specific field-level errors

### 3. Loading States
- Button loaders during API calls
- Profile page spinner while loading user data
- Disabled buttons during submission

### 4. Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px
- Touch-friendly buttons and inputs
- Optimized spacing for all screen sizes

### 5. User Feedback
- Success notifications
- Error alerts with details
- Loading indicators
- Visual feedback on interactions

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Security Considerations

⚠️ **Important**: This is a frontend application. For production:

1. **HTTPS**: Always use HTTPS in production
2. **Token Security**: 
   - Consider using httpOnly cookies for additional security
   - Implement token refresh mechanism
   - Add token expiration handling
3. **CORS**: Ensure proper CORS configuration on the backend
4. **Input Validation**: Server-side validation is essential
5. **Rate Limiting**: Implement rate limiting on the backend
6. **Password Security**: Never log or display passwords in production

## Troubleshooting

### Token Not Persisting
- Check if localStorage is enabled in browser settings
- Verify cookies/storage settings in browser privacy options

### API Calls Failing
- Check network connectivity
- Verify API endpoint is correct
- Check browser console for CORS errors
- Verify JWT token format in Authorization header

### Page Not Loading
- Clear browser cache
- Check console for JavaScript errors
- Verify all files are in the same directory
- Ensure index.html is opened (not from file system, use Live Server)

## Code Structure

### HTML (index.html)
- Three main sections: Register, Login, Profile pages
- Form elements with proper IDs for JavaScript targeting
- Loading states and error message elements
- Semantic HTML structure

### CSS (styles.css)
- CSS custom properties (variables) for colors and styling
- Flexbox and Grid layouts
- Media queries for responsive design
- Animation keyframes for smooth transitions
- Focus states for accessibility

### JavaScript (script.js)
- **API Layer**: Fetch API calls with proper headers
- **Validation Layer**: Email, password, and form validation
- **State Management**: localStorage for token and user data
- **DOM Manipulation**: Dynamic page switching and form updates
- **Event Handlers**: Form submissions and user interactions

## Customization

### Change Color Scheme
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #10b981;
    /* ... other colors ... */
}
```

### Modify API Endpoint
Update the `API_BASE_URL` in `script.js`:
```javascript
const API_BASE_URL = 'https://your-api-endpoint/api/users';
```

### Add Additional Form Fields
1. Add input element to HTML
2. Add validation function in JavaScript
3. Add error display element
4. Update API payload

## Future Enhancements

- [ ] Password reset functionality
- [ ] Two-factor authentication
- [ ] Social login integration (Google, GitHub)
- [ ] Update profile functionality
- [ ] Change password feature
- [ ] Account deletion
- [ ] Email verification
- [ ] Session timeout handling
- [ ] Refresh token mechanism
- [ ] User preferences storage

## License

Free to use for personal and commercial projects.

## Support

For issues or questions, refer to:
1. Browser console for error messages
2. Check network tab in developer tools for API responses
3. Verify API documentation and endpoint URLs
4. Test with different browsers

## Version

v1.0.0 - Initial Release
