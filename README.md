# Instagram Clone - Social Media App 📸✨

<div align="center">

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/) [![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/) [![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/) [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/) [![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)

</div>

## 📖 Project Description

**Instagram Clone** is a modern, high-performance social media application designed to bring people together. It features a beautiful, highly responsive user interface inspired by Instagram, smooth animations, and real-time data synchronization.

Beyond its clean design, the application is built with a focus on secure routing, robust state management, and scalable cloud architecture. Developed using modern web technologies:

- **React** (State Management & UI)
- **Firebase** (Authentication, Firestore Database, & Storage)
- **JavaScript** (Application Logic)
- **Tailwind CSS** (Utility-first Styling & Custom Design)
- **React Router DOM** (Secure & Dynamic Navigation)

## 🌐 Live Demo ⚡

[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://instagram-clone.vercel.app)

Experience the application live here: **[instagram-clone.vercel.app](https://instagram-clone.vercel.app)** *(Note: Replace with your actual deployment link)*

## 📸 Screenshots 🖼️

<div align="center">
  <table>
    <tr>
      <th align="center">Screen</th>
      <th align="center">Desktop View</th>
      <th align="center">Mobile View</th>
    </tr>
    <tr>
      <td align="center"><strong>Dashboard (Feed)</strong></td>
      <td align="center"><img src="https://via.placeholder.com/300x200.png?text=Dashboard+Desktop" alt="Dashboard Desktop" width="300"/></td>
      <td align="center"><img src="https://via.placeholder.com/80x160.png?text=Mobile" alt="Dashboard Mobile" width="80"/></td>
    </tr>
    <tr>
      <td align="center"><strong>Login/SignUp Portal</strong></td>
      <td align="center"><img src="https://via.placeholder.com/300x200.png?text=Login+Desktop" alt="Login Desktop" width="300"/></td>
      <td align="center"><img src="https://via.placeholder.com/80x160.png?text=Mobile" alt="Login Mobile" width="80"/></td>
    </tr>
    <tr>
      <td align="center"><strong>User Profile</strong></td>
      <td align="center"><img src="https://via.placeholder.com/300x200.png?text=Profile+Desktop" alt="Profile Desktop" width="300"/></td>
      <td align="center"><img src="https://via.placeholder.com/80x160.png?text=Mobile" alt="Profile Mobile" width="80"/></td>
    </tr>
  </table>
  <p><em>* Replace these placeholder URLs with your actual screenshots in the `src/assets` folder.</em></p>
</div>

## 📖 Table of Contents

- [🛠️ Technologies & Styles Used 🎨](#️-technologies--styles-used-)
- [✨ Core Features](#-core-features)
- [🗺️ Application Pages](#️-application-pages)
- [📂 Folder Structure](#-folder-structure)
- [🚀 Installation Instructions](#-installation-instructions)
- [💻 How to run the development server](#-how-to-run-the-development-server)
- [🤝 How to Contribute](#-how-to-contribute)
- [✍️ Author](#️-author)

---

## 🛠️ Technologies & Styles Used 🎨

- **Frontend Core:** React 18, React Router v6
- **Backend/BaaS:** Firebase 9 (Auth, Firestore)
- **Styling:** Tailwind CSS v3
- **UI Components:** React Loading Skeleton for skeleton loaders
- **Utilities:** `date-fns` for time formatting
- **Build Tool:** Create React App

---

## ✨ Core Features

- **User Authentication:** Secure Sign Up, Log In, and Log Out functionality using Firebase Auth.
- **Real-time Feed:** A dynamic dashboard showing posts from followed users, updated in real-time using Firestore.
- **Social Interactions:** Like posts, add comments, and follow/unfollow other users.
- **User Profiles:** Dedicated profile pages for users to display their posts, follower count, and following count.
- **Skeletons:** Smooth loading skeleton animations for better User Experience during data fetching.
- **Fully Responsive:** Flawless experience across desktop, tablet, and mobile displays.
- **Secure Access:** Protected routes ensuring only authenticated users can access the dashboard.

## 🗺️ Application Pages

The application is split into several secure and public zones, providing a seamless user experience:

- **Authentication (`/login`, `/signup`)**: Visually stunning login and registration portals with secure token handling.
- **Dashboard (`/`)**: The core feed workspace. Features smooth interactions for liking and commenting on posts.
- **Profiles (`/p/:username`)**: User profiles showing grid-based posts, followers, and following data.
- **My Profile / Friends Profile**: Dynamic rendering based on whether the user is viewing their own profile or a friend's.
- **Settings**: Account configuration and settings pages.

---

## 📂 Folder Structure

The application strictly adheres to a clean and modular architecture:

```text
src/
├── Components/      # Reusable UI components (Post, Sidebar, Timeline)
├── constants/       # Global constants and route definitions
├── context/         # Global React Contexts (e.g., Firebase, AuthContext)
├── hooks/           # Custom React hooks (useAuthListener, useUser)
├── lib/             # Third-party library initializations (Firebase init)
├── pages/           # Route-level components (Login, SignUp, Dashboard, Profile)
├── services/        # Firebase API calls and database functions
├── styles/          # Tailwind CSS definitions and custom CSS
└── seed.js          # Mock data seeding for Firestore
```

---

## 🚀 Installation Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/waleedtarbosh/instagram-clone.git
   cd instagram-clone
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file based on your Firebase configuration and add your API credentials.

---

## 💻 How to run the development server

Start the development server by running:

```bash
npm start
```

Then, open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Design Decisions

The visual identity of this application revolves around a clean, minimal aesthetic that mimics Instagram.
* **Tailwind CSS:** Selected for its utility-first approach, allowing rapid UI prototyping and highly maintainable styling without leaving the markup.
* **Component Architecture:** Leveraging React Router v6 and secure routing, the UI is decoupled into modular components, ensuring a highly responsive and seamless single-page application experience across all devices.

---

## 🚀 Future Improvements

While the application fulfills all core requirements, future iterations could include:
* **Image Uploads:** Allowing users to upload and share their own photos.
* **Direct Messaging:** Real-time chat functionality between users.
* **Story Feature:** 24-hour expiring image and video stories.
* **Explore Page:** An algorithmically driven page to discover new users and content.

---

## 🤝 How to Contribute

Contributions, issues, and feature requests are welcome!

---

## ✍️ Author

**Waleed Tarbosh** - _Project Creator_

- GitHub: [@waleedtarbosh](https://github.com/waleedtarbosh)

