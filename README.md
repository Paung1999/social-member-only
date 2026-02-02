# Social Member Only

A cohesive message board application built with Node.js, Express, and PostgreSQL. This application demonstrates authentication, membership tiers, and protected routes where only authenticated "Pro" members can create messages, while administrators manage content.

## 🚀 Features

*   **User Authentication**: Secure Signup and Login using Passport.js and bcryptjs.
*   **Membership Tiers**:
    *   **Outsider**: Can view message headlines (restrictions apply based on specific logic).
    *   **Basic Member**: Can view messages but cannot post.
    *   **Pro Member**: Can create new messages (`/create`).
    *   **Admin**: Has privileges to delete messages.
*   **Membership Upgrade**: Users can upgrade their status to "Pro" via the UI.
*   **Responsive UI**: Styled with Tailwind CSS (v4).
*   **Database**: Persistent data storage using PostgreSQL.

## 🛠 Tech Stack

*   **Backend**: Node.js, Express.js
*   **Database**: PostgreSQL (`pg` library)
*   **Templating**: EJS (Embedded JavaScript)
*   **Styling**: Tailwind CSS
*   **Authentication**: Passport.js (Local Strategy)
*   **Session Management**: Express Session & Connect Flash

## 📋 Prerequisites

Before you begin, ensure you have met the following requirements:

*   Node.js (v14 or higher)
*   PostgreSQL installed and running locally.

## ⚙️ Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Paung1999/social-member-only.git
    cd social-member-only
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Environment Variables:**

    Create a `.env` file in the root directory and add the following:

    ```env
    PORT=3000
    SESSION_SECRET=your_super_secret_key
    # Database Configuration (Adjust to your local postgres credentials)
    DB_USER=your_postgres_user
    DB_PASSWORD=your_postgres_password
    DB_HOST=localhost
    DB_PORT=5432
    DB_NAME=members_only
    ```

4.  **Database Setup:**

    You need to create the database and tables. Run the following SQL commands in your PostgreSQL shell (`psql`):

    ```sql
    CREATE DATABASE members_only;

    \c members_only;

    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      username VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      membership_status VARCHAR(50) DEFAULT 'basic',
      is_admin BOOLEAN DEFAULT FALSE
    );

    CREATE TABLE messages (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      body_text TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      author_id INTEGER REFERENCES users(id) ON DELETE CASCADE
    );
    ```

5.  **Build CSS:**

    Compile the Tailwind styles.

    ```bash
    npm run build:css
    ```

6.  **Run the Server:**

    ```bash
    # Using Nodemon (for development)
    npx nodemon app.js

    # Or standard node
    node app.js
    ```

7.  **Access the App:**

    Open your browser and navigate to `http://localhost:3000`.

## 📂 Project Structure

```plaintext
social-member-only/
├── configs/
│   ├── database.js      # PostgreSQL pool connection
│   └── passport.js      # Passport Local Strategy logic
├── middleware/
│   └── auth.js          # Middleware for isAuth, isMember, isAdmin
├── public/
│   └── css/
│       └── styles.css   # Generated Tailwind CSS
├── routes/
│   ├── indexRouter.js   # Homepage route
│   ├── messageRoute.js  # CRUD for messages
│   └── userRouter.js    # Auth and Profile routes
├── src/
│   └── styles/
│       └── tailwind.css # Tailwind input file
├── views/               # EJS Templates
├── app.js               # Application Entry Point
├── package.json
└── .env
```

## 🛡 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | View all messages |
| `GET` | `/users/signup` | Public | Sign up page |
| `POST` | `/users/login` | Public | Log in user |
| `POST` | `/users/upgrade` | Auth | Upgrade status to 'Pro' |
| `GET` | `/messages/create` | Pro Member | Form to create a message |
| `POST` | `/messages/create` | Pro Member | Submit a new message |
| `DELETE` | `/messages/:id` | Admin | Delete a message |

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any features or bug fixes.

## 📄 License

This project is licensed under the ISC License.