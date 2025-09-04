Email Analyzer Frontend
Overview
The Email Analyzer Frontend is a React.js application that provides a user interface for generating unique email subjects, sending test emails, and analyzing email headers to display the Email Service Provider (ESP) and receiving chain. It communicates with the Email Analyzer Backend (deployed on Render) to process emails sent to yagyasoni129@gmail.com with subjects starting with Test-.
Features

Generate unique email subjects (e.g., Test-1631234567890).
Display instructions to send a test email to a specified address.
Process emails via the backend to retrieve ESP (e.g., Gmail) and receiving chain (e.g., SMTP headers).
View the latest processed email result.

Tech Stack

React.js: Frontend framework for building the UI.
Axios: For making HTTP requests to the backend.
Netlify: Hosting platform for deployment.

Prerequisites

Node.js (v16 or higher) and npm
Git
Netlify account (for deployment)
Backend deployed on Render (URL: https://email-analyzer-backend.onrender.com)

Setup Instructions

Clone the Repository:
git clone https://github.com/your-username/email-analyzer-frontend.git
cd email-analyzer-frontend


Install Dependencies:
npm install


Verify Build Script:

Ensure package.json contains:"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "test": "react-scripts test",
  "eject": "react-scripts eject"
}


Run npm run build to confirm the build directory is created:npm run build
dir build




Run Locally:
npm start


Open http://localhost:5173 to view the app.
Ensure the backend is running at https://email-analyzer-backend.onrender.com or locally at http://localhost:3001.



Deployment to Netlify

Push to GitHub:

Ensure .gitignore excludes node_modules, .env, build, dist:node_modules/
.env
dist/
build/


Commit and push:git add .
git commit -m "Prepare frontend for deployment"
git push origin main




Configure Netlify:

Log in to https://www.netlify.com.
Create a new site: New site from Git > Select email-analyzer-frontend repository.
Set build settings:
Branch: main
Build command: npm run build
Publish directory: build (if npm run build creates build; otherwise, use dist if applicable).


Deploy the site.


Troubleshooting Build Failure:

If Netlify reports a missing build directory:
Run npm run build locally to confirm the output directory (build or dist).
Update the publish directory in Netlify to match (e.g., dist if build is not created).
Check Netlify logs for build errors and ensure dependencies are listed in package.json:"dependencies": {
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.3.4",
  "react-scripts": "^5.0.1"
}







Usage

Open the deployed site (e.g., https://email-analyzer-frontend.netlify.app).
Click Generate Subject to get a unique subject (e.g., Test-1631234567890) and email (yagyasoni129@gmail.com).
Send a test email:
From another Gmail account (via https://mail.google.com).
To: yagyasoni129@gmail.com
Subject: Paste the exact subject.
Body: Any text (e.g., "Test email").
Wait 10–20 seconds.


Click Process Email to view the ESP (e.g., Gmail) and receiving chain (e.g., SMTP headers).
Click Get Latest Result to view the last processed email.

Project Structure
email-analyzer-frontend/
├── src/
│   ├── App.jsx          # Main React component
│   ├── App.css          # Styles for App.jsx
│   ├── index.js         # Entry point
│   ├── index.css        # Global styles
├── public/
│   ├── index.html       # HTML template
│   ├── favicon.ico      # Favicon
│   ├── manifest.json    # Web app manifest
├── package.json         # Dependencies and scripts
├── package-lock.json    # Dependency versions
├── .gitignore           # Excludes node_modules, build, etc.

Troubleshooting

Build Failure: Verify npm run build creates the build directory locally. Update Netlify’s publish directory if it’s dist.
CORS Errors: Ensure the backend (app.js) allows the Netlify URL:app.use(cors({ origin: 'https://email-analyzer-frontend.netlify.app' }));


Email Not Found: Check yagyasoni129@gmail.com for the email in Inbox, Spam, Trash, or All Mail.

Contributing

Fork the repository.
Create a feature branch: git checkout -b feature-name.
Commit changes: git commit -m "Add feature".
Push: git push origin feature-name.
Create a pull request.
