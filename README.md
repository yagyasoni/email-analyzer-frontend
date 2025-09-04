# Email Analyzer Frontend

## Overview
The **Email Analyzer Frontend** is a React.js application that provides a user interface for generating unique email subjects, sending test emails, and analyzing email headers to display the Email Service Provider (ESP) and receiving chain.  
It communicates with the **Email Analyzer Backend** (deployed on Render) to process emails sent to [yagyasoni129@gmail.com](mailto:yagyasoni129@gmail.com) with subjects starting with `Test-`.

---

## Features
- Generate unique email subjects (e.g., `Test-1631234567890`).
- Display instructions to send a test email to a specified address.
- Process emails via the backend to retrieve ESP (e.g., Gmail) and receiving chain (e.g., SMTP headers).
- View the latest processed email result.

---

## Tech Stack
- **React.js**: Frontend framework for building the UI.  
- **Axios**: For making HTTP requests to the backend.  
- **Netlify**: Hosting platform for deployment.  

---

## Prerequisites
- Node.js (v16 or higher) and npm  
- Git  
- Netlify account (for deployment)  
- Backend deployed on Render (URL: [https://email-analyzer-backend.onrender.com](https://email-analyzer-backend.onrender.com))  

---

## Setup Instructions

### Clone the Repository
```bash
git clone https://github.com/your-username/email-analyzer-frontend.git
cd email-analyzer-frontend

