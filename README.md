# AI-Powered Smart Expense Tracker

AI-Powered Smart Expense Tracker is a frontend web application developed using **HTML, CSS, and JavaScript**. The project helps users record daily expenses, track monthly spending, manage a budget, and receive smart saving suggestions.

The application uses **rule-based AI logic** to automatically suggest expense categories based on keywords entered by the user. It also uses browser **LocalStorage** to save expenses and budget details, so the data remains available even after refreshing the page.

## Features

- Add daily expenses with title, amount, category, date, and payment mode
- Automatic category suggestion using rule-based AI logic
- Monthly budget tracking
- Total expense calculation
- Remaining budget display
- Budget warning when spending exceeds the limit
- Category-wise spending summary
- Smart saving suggestions
- Edit and delete expense records
- Data persistence using LocalStorage
- Responsive dashboard design

## Technologies Used

- HTML
- CSS
- JavaScript
- Browser LocalStorage

## Project Modules

### 1. Expense Entry Module
Allows users to enter expense details such as title, amount, category, date, and payment mode.

### 2. AI Category Prediction Module
Suggests a suitable category automatically based on keywords in the expense title.

### 3. Dashboard Module
Displays total expenses, budget amount, remaining balance, and transaction count.

### 4. Category Summary Module
Shows category-wise spending using visual spending bars.

### 5. Smart Suggestion Module
Generates saving suggestions based on budget usage and spending patterns.

### 6. LocalStorage Module
Stores expense records and budget values in the browser.

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Make sure the folder contains these files:

```text
index.html
style.css
script.js
```

4. Open `index.html` in a browser.

Or run this command in the VS Code terminal on Windows:

```bash
start index.html
```

You can also use the **Live Server** extension in VS Code for a better development experience.

## Folder Structure

```text
AI-Powered-Smart-Expense-Tracker/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Future Enhancements

- Add user login and authentication
- Store data in a backend database
- Add monthly PDF report generation
- Add income tracking
- Add savings goal feature
- Add advanced charts
- Add cloud synchronization
- Add real machine learning model for category prediction

## Conclusion

This project demonstrates how a simple web application can help users manage personal expenses effectively. It combines frontend web development, LocalStorage, dynamic calculations, and rule-based AI logic to create a useful and easy-to-use expense tracking system.

## Author

**Kondapaturi Yaswanth Kumar**  
MCA Student  
SRM Institute of Science and Technology
