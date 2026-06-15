# Quiz Optimizer

A full-stack quiz optimization system built using Next.js, TypeScript and Supabase.

---

## Features

- Dynamic quiz loading
- Multiple-choice questions
- Automatic score calculation
- Dynamic routing
- Supabase database integration
- Dynamic Programming optimization using the 0/1 Knapsack algorithm

---

## Technologies Used

- Next.js
- React
- TypeScript
- Supabase
- Dynamic Programming

---

## Dynamic Programming Approach

The application uses the 0/1 Knapsack algorithm to select the optimal set of questions that maximizes total score while remaining within a user-defined time limit.

The optimization feature treats each question as an item with:

- Score (value)
- Time Required (weight)

The system uses the 0/1 Knapsack algorithm to maximize total score while keeping the total time within the selected time limit.

---

## API Documentation

### Optimize Question Set

**Endpoint**

```http
POST /api/optimize
```

**Request Body**

```json
{
  "timeLimit": 15,
  "questions": [...]
}
```

**Response**

```json
{
  "maxScore": 30,
  "selectedQuestions": [...]
}
```

## Database Design

### Database Schema

![Database Schema](Screenshots/Database.png)

Tables:

- quizzes
- questions
- options

Relationships:

- One quiz has many questions
- One question has many options
- One option is marked as correct

---

## Application Screenshots

### Home Page

![Home Page](Screenshots/Home-page.png)

### Quiz Page

![Quiz Page](Screenshots/Quiz.png)

### Optimization Result

![Optimization Result](Screenshots/Optimization.png)

---

## Development Notes

This project was designed, implemented, tested, and documented within approximately 4 hours as part of a time-constrained technical assessment.

Given the limited development window, priority was placed on:

- Core application functionality
- Database design and integration
- Dynamic Programming implementation
- API development
- End-to-end user workflow

The primary objective was to deliver a fully functional solution that satisfies the assessment requirements while maintaining clean and understandable code.

## Installation

```bash
npm install
npm run dev
```

---

## Author

Chanara Wickramasinghe
