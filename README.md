# College Freshers Party Invitation Website 🎉

A beautiful, interactive website for college freshers party invitations built with HTML, CSS, and JavaScript.

## Features

- **Interactive Name Entry**: Users enter their name on the main page
- **Personalized Invitations**: Dynamic welcome message with the user's name
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Cheerful colors and smooth animations
- **Data Persistence**: Names are saved using localStorage and sessionStorage
- **Share Functionality**: Users can share their invitation with friends
- **Celebration Effects**: Confetti animation on the invitation page

## Files Structure

- `index.html` - Main page with welcome message and name input form
- `invite.html` - Personalized invitation page with party details
- `styles.css` - All styling with responsive design and animations
- `script.js` - JavaScript functionality for form handling and data transfer

## How It Works

1. **Main Page (index.html)**:
   - Displays a welcome message for the freshers party
   - Contains a form where users enter their name
   - Validates the input and saves the name to localStorage
   - Redirects to the invitation page after successful submission

2. **Invitation Page (invite.html)**:
   - Retrieves the saved name from localStorage
   - Displays a personalized welcome message
   - Shows detailed party information (date, time, venue, theme)
   - Includes RSVP information and additional notes
   - Provides buttons to go back or share the invitation

## Technical Details

- **Data Transfer**: Uses localStorage as primary storage and sessionStorage as backup
- **Fallback**: If localStorage fails, tries URL parameters
- **Validation**: Client-side validation for name input
- **Responsive**: CSS Grid and Flexbox for responsive layout
- **Animations**: CSS animations and JavaScript confetti effects
- **Accessibility**: Proper form labels and keyboard navigation

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## Usage

1. Open `index.html` in a web browser
2. Enter your name in the form
3. Click "Get My Invitation!"
4. View your personalized invitation
5. Use the back button to return to the main page
6. Share your invitation with friends using the share button

## Customization

You can easily customize:
- Party details (date, time, venue, theme) in `invite.html`
- Colors and styling in `styles.css`
- Form validation rules in `script.js`
- Welcome messages and content in both HTML files

Enjoy your freshers party! 🎊
