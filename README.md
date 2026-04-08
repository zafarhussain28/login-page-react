
🚀 Live Demo
👉 https://login-page-react-iota-ten.vercel.app/


# PopX React Assignment

A polished, production-quality React application built as a frontend assignment. This project focuses on pixel-perfect UI implementation, clean code architecture, and a smooth user experience.

## ✨ Features
- **Mobile-First Design**: Centered 375px container simulating a modern mobile app experience.
- **Authentication**: Local-storage based registration and login system.
- **Protected Routes**: Secure account page accessible only to logged-in users.
- **Modern UI/UX**: Built with Tailwind CSS v4 and Framer Motion for smooth transitions and interactions.
- **Form Validation**: Real-time validation for registration and login forms.

## 🚀 Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **State Management**: React Context API

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd educase-tasks
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔐 Authentication Logic
This application uses a frontend-only authentication flow:
1. **Register**: User data is captured and stored in the browser's `localStorage` under the key `popx_user`. An `isAuthenticated` flag is set to `true`.
2. **Login**: Credentials are validated against the data stored in `localStorage`.
3. **Session Management**: The `AuthContext` provider wraps the application, managing the global authentication state and ensuring persistence across page reloads.
4. **Guards**: Custom route guards prevent unauthorized access to the `Account` page and redirect logged-in users away from `Login` and `Signup` screens.

## 📝 Assignment Notes
- Focus was placed on matching typography and spacing exactly as per modern UI standards.
- Reusable components were developed for `InputField` and `Button` to ensure DRI (Don't Repeat Yourself) principles.
- No external heavy libraries (like Redux or Formik) were used to keep the project light and maintainable.
