# Osler - Mobile Authentication UI

A beautifully designed authentication interface built with **React Native** and **Expo**, inspired by the Dribbble design: [Osler AI Telehealth App](https://dribbble.com/shots/24783022-osler-AI-Telehealth-Telemedicine-App-Sign-In-Sign-Up-UI)

## Overview

This project demonstrates how to build a polished, responsive mobile authentication UI using only **core React Native components**. The app features a professional Sign In and Sign Up flow with clean layout structure, proper spacing, and modern design patterns.

## Features

✅ **Sign In Screen**
- App logo section with branding
- Email input field with icon
- Password input field with visibility toggle
- Sign In button with shadow effect
- Forgot Password link
- Social login buttons (Google, Facebook, Apple)
- Sign Up navigation link

✅ **Sign Up Screen**
- Full Name input field
- Email input field
- Password creation with confirmation
- Terms and conditions checkbox
- Create Account button
- Social signup options
- Sign In navigation link

✅ **Design Highlights**
- Clean, modern UI with proper spacing and alignment
- Responsive layout for mobile screens
- Support for both light and dark modes
- Smooth animations and transitions
- Accessible input fields with icons and labels
- Professional color scheme and typography

## Tech Stack

- **React Native** - Mobile UI framework
- **Expo** - Development platform and build tools
- **Expo Router** - File-based routing
- **TypeScript** - Type-safe development

## Project Structure

```
AuthApp/
├── src/
│   ├── app/
│   │   ├── _layout.tsx          # Root layout with navigation
│   │   ├── index.tsx            # Sign In screen route
│   │   └── sign-up.tsx          # Sign Up screen route
│   ├── screens/
│   │   ├── sign-in-screen.tsx   # Sign In screen component
│   │   └── sign-up-screen.tsx   # Sign Up screen component
│   ├── components/              # Reusable components
│   ├── hooks/                   # Custom React hooks
│   ├── constants/
│   │   └── theme.ts             # Theme configuration
│   └── global.css               # Global styles
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd AuthApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

### Running the App

- **iOS Simulator**
  ```bash
  npm run ios
  ```

- **Android Emulator**
  ```bash
  npm run android
  ```

- **Web Browser**
  ```bash
  npm run web
  ```

- **Expo Go App**
  - Scan the QR code displayed in terminal with Expo Go app

## UI Components Used

All components are built using **core React Native components**:

- `View` - Container layouts
- `Text` - Text display
- `TextInput` - Input fields
- `TouchableOpacity` - Interactive buttons
- `ScrollView` - Scrollable content
- `KeyboardAvoidingView` - Keyboard handling
- `SafeAreaView` - Safe area layout (from react-native-safe-area-context)

## Theme System

The app includes a comprehensive theming system with:
- **Light and Dark Mode Support** - Automatic theme detection
- **Color Palette** - Defined colors for text, backgrounds, and UI elements
- **Spacing System** - Consistent spacing scale
- **Typography** - Font size and weight definitions

### Customizing Theme

Edit `src/constants/theme.ts` to customize:
- Colors
- Font families
- Spacing scale
- Component sizes

## Design Details

### Color Scheme
- **Primary Blue**: `#0066FF` - Used for buttons and interactive elements
- **Background**: Adaptive (white/dark) - Based on system theme
- **Text**: Adaptive - High contrast for readability
- **Secondary Gray**: For subheadings and metadata

### Typography
- **Heading**: 32px, Bold (700)
- **Subheading**: 16px, Regular (400)
- **Labels**: 14px, Semi-bold (600)
- **Body**: 16px, Regular (400)

### Spacing Scale
- **half**: 2px
- **one**: 4px
- **two**: 8px
- **three**: 16px
- **four**: 24px
- **five**: 32px
- **six**: 64px

## Navigation Flow

```
Sign In Screen (index.tsx)
├── Email Input
├── Password Input
├── Sign In Button
├── Forgot Password → (Can add forgot password screen)
├── Social Login Buttons
└── Sign Up Link → Sign Up Screen (sign-up.tsx)
    ├── Full Name Input
    ├── Email Input
    ├── Password Input
    ├── Confirm Password Input
    ├── Terms Checkbox
    ├── Create Account Button
    ├── Social Signup
    └── Sign In Link → Back to Sign In Screen
```

## Features Demonstrated

### Responsive Design
- Mobile-first approach
- Proper keyboard handling
- Safe area considerations for notched devices
- Adaptive layouts for different screen sizes

### Input Handling
- Email validation ready
- Password visibility toggle
- Icon-based visual feedback
- Proper placeholder text

### Interactive Elements
- Touchable buttons with opacity feedback
- Navigation between screens
- Checkbox interaction
- Form state management

### Accessibility
- Clear labels for all inputs
- Proper text hierarchy
- High contrast text
- Touch targets (min 44x44 points)

## Performance Optimizations

- Minimal re-renders using React hooks
- Optimized StyleSheet usage
- Efficient scroll performance
- Lightweight component structure

## Code Quality

- **TypeScript** for type safety
- **Proper folder structure** for scalability
- **Reusable components** for maintainability
- **Consistent styling** across screens

## Browser Compatibility

- ✅ iOS (12+)
- ✅ Android (5.0+)
- ✅ Web (Chrome, Safari, Firefox, Edge)

## Future Enhancements

- [ ] Add form validation
- [ ] Implement API integration
- [ ] Add loading states
- [ ] Create forgot password recovery flow
- [ ] Add email verification screen
- [ ] Implement social login integration
- [ ] Add animations and transitions
- [ ] Create profile setup screen

## Contributing

This is an educational project demonstrating React Native UI implementation. Feel free to fork and experiment with different designs and features.

## License

MIT License - See LICENSE file for details

## Resources

- [Dribbble Design Reference](https://dribbble.com/shots/24783022-osler-AI-Telehealth-Telemedicine-App-Sign-In-Sign-Up-UI)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)

## Screenshots

### Sign In Screen
[Screenshot will be added]

### Sign Up Screen
[Screenshot will be added]

---

**Built with ❤️ for mobile UI learning**
