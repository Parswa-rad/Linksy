# 🔗 Linksy

### Shorten your links. Simplify your sharing.

**Linksy** is a modern and lightweight URL shortener designed to make long URLs shorter, cleaner, and easier to share.

With Linksy, you can quickly convert long URLs into short links, retrieve original URLs from shortened links, and manage your links through a simple and intuitive interface.

Whether you're sharing links or organizing your URLs, Linksy makes the process simple and convenient.

## ✨ Features

- **URL Shortening:** Convert long URLs into short, shareable links.
- **URL Expansion:** Retrieve the original URL from a shortened link.
- **Automatic Redirection:** Redirect users to their original destination using short links.
- **Unique Short Links:** Generate unique codes for shortened URLs.
- **URL Validation:** Validate URLs before processing them.
- **Link Management:** Organize and manage shortened links.
- **Clean Interface:** A simple and user-friendly experience.

## 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Tools & Libraries

- Helmet
- CORS
- dotenv
- Body Parser
- Git & GitHub

## ⚙️ Environment Variables

Create a `.env` file in the root directory and configure the following variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
BASE_URL=http://localhost:3000
```

| Variable    | Description                                |
| ----------- | ------------------------------------------ |
| `PORT`      | Port number used by the server.            |
| `MONGO_URI` | MongoDB connection string.                 |
| `BASE_URL`  | Base URL used to generate shortened links. |

**Note:** Update `BASE_URL` to your production domain when deploying the application.

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Parswa-rad/Linksy.git
```

2. Navigate to the project directory:

```bash
cd Linksy
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure your environment variables.

5. Start the server:

```bash
npm start
```

6. Open your browser and visit:

```text
http://localhost:3000
```

## 📁 Project Structure

```text
Linksy/
├── controllers/
├── models/
├── public/
├── routes/
├── utils/
├── views/
├── app.js
├── server.js
├── package.json
└── .env
```

## 🎯 Project Goals

Linksy was built as a full-stack development project to explore and practice:

- Building RESTful APIs with Express.js.
- Working with MongoDB and Mongoose.
- URL validation and processing.
- Generating unique short URLs.
- Handling HTTP redirects.
- Connecting frontend and backend.

## 👨‍💻 Author

**Parsa**

- GitHub: [@Parswa-rad](https://github.com/Parswa-rad)

---

<p align="center">
  Made with ❤️ by Parsa
</p>
