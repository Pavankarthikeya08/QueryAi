# QueryAI 🚀

QueryAI is an AI-powered database assistant that allows users to interact with SQL databases using natural language instead of writing SQL queries manually.

Users can simply ask questions in plain English, and QueryAI automatically:

- Converts natural language into SQL
- Executes queries on the database
- Displays results in tabular format
- Generates visual charts and insights
- Supports analytical and business-oriented questions

---

## Features

✅ Natural Language to SQL Conversion

✅ SQL Query Execution

✅ SQLite Database Support

✅ MySQL Database Support

✅ AI-Powered Query Understanding

✅ Data Visualization

✅ Business Insights Generation

✅ Interactive Dashboard

✅ User-Friendly Interface

---

## Example Queries

```text
Show me monthly revenue trends

List top 10 customers by revenue

What is the average salary of employees?

Show total sales for each product category

Predict revenue for the next 3 months

How many employees do I need to reach ₹10,00,000 revenue?
```

---

## Tech Stack

### Frontend

- React.js
- Axios
- Chart.js / Recharts
- CSS

### Backend

- Node.js
- Express.js

### Database

- SQLite
- MySQL

### AI

- Google Gemini API

---

## Project Architecture

```text
User Question
      ↓
Frontend (React)
      ↓
Backend API (Node.js)
      ↓
Gemini API
      ↓
Generated SQL Query
      ↓
Database Execution
      ↓
Results
      ↓
Tables + Charts + Insights
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/QueryAi.git
cd QueryAi
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

### Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

---

## Run Backend

```bash
cd backend
npm start
```

---

## Run Frontend

```bash
cd frontend
npm start
```

---

## How It Works

1. User enters a question in plain English.
2. Backend sends schema information and user prompt to Gemini.
3. Gemini generates a valid SQL query.
4. Backend executes the query against the selected database.
5. Results are returned to the frontend.
6. Frontend displays:
   - Generated SQL
   - Query Results
   - Charts
   - Insights

---

## Future Enhancements

- PostgreSQL Support
- CSV Upload & Querying
- Multi-Database Connections
- Advanced Forecasting Models
- User Authentication
- Query History
- Export Reports (PDF/Excel)
- Voice-Based Queries

---

## Author

Pavan Karthikeya

---

## License

This project is licensed under the MIT License.
