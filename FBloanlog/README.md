# FBloanlog Node.js Backend

This is a Node.js backend using Express.js to receive data from the easy-loan-log frontend and save it to a MySQL database.

## Features
- REST API endpoints for loan, debtor, and payment
- MySQL database connection using mysql2
- Environment variable support with dotenv

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file with your MySQL connection details:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=easy_loan_log
   PORT=3001
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## Endpoints
- `POST /api/debtors` - Add debtor
- `POST /api/loans` - Add loan
- `POST /api/payments` - Add payment

You can expand endpoints as needed.
