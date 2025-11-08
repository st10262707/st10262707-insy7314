READ ME FILE


Customer Portal App - User Guide

Overview

This application provides a secure portal for customers to log in and manage their profile and access protected services. Authentication and data management use Firebase, ensuring passwords are hashed, salted, and securely transmitted.

 Features

- Secure login with email and password
- Encrypted traffic via SSL
- Password validation and input whitelisting
- Modern UI: seamless navigation and responsive design
- Backend API protected by Firebase Authentication (no public registration)

Getting Started

1. Prerequisites

- A modern web browser (Chrome, Edge, Firefox)
- Your login email and password (users are pre-created by administrators)
- Stable internet connection

2. User Login

- Go to the portal URL provided by your administrator.
- Click on **Go to Login**.
- Enter your **email** and **password** provided to you.
- If authentication succeeds, you'll be redirected to your dashboard.

3. Security

- All passwords are securely hashed and salted by Firebase.
- All site and API traffic is encrypted with SSL.
- Invalid or suspicious input is blocked by RegEx-based validation.

4. Updating Profile or Password

- Go to the settings or account page.
- You may update basic user details or password (if enabled by your administrator).
- Profile changes are saved securely to the Firebase backend.

5. Troubleshooting

- If you cannot log in, verify your credentials. If issues persist, contact your administrator to reset your account.
- If the login page fails to load, ensure you are using the correct portal address and have a stable connection.

6. Developer Setup

- Clone the repository:  
  `git clone <your-repo-url>`
- Follow the `/src` folder code organization for backend.
- Create a Firebase project and enable **Email/Password** Authentication in [Firebase Console](https://console.firebase.google.com).
- Add your app's Firebase configuration to `firebaseConfig.js`.
- Install dependencies using `npm install`.
- Start the backend server:  
  `node src/server.js`
- Connect React frontend and point API calls to `/api/auth/login`.



For issues or feedback, reach out to your administrator or file a GitHub issue in the project repo.


