
# 🧮 React Calculator App

## 🔷🔹 Introduction

The React Calculator App is a responsive web application built with React. 
It provides a user-friendly interface and mimics the behavior of a real calculator.

---

### ⚡ Features

- Basic arithmetic operations: Addition, Subtraction, Multiplication, Division
- Decimal number support with input validation and precision control
- Smart input handling (prevents invalid or consecutive operators)
- Number formatting for improved readability
- Continue calculations after pressing "="
- Delete last input & reset the calculator
- Responsive sizing using CSS clamp(), Grid, and Flexbox 
- Consistent user experience across mobile, tablet, and desktop
- Clean and modern responsive design

---

### 🔹 Project Demo

[▶️ Watch the Calculator App Demo on YouTube](https://youtu.be/SNTWqEOqOY8)

---

### 🛠 Technologies Used

- **React 19** – Frontend library
- **JavaScript (ES6+)** – Core logic
- **CSS3** – Styling and responsive layout
- **Vite 6** – Development tooling and build tool

---

### 🛠 Installation

1. Clone the repository
   ```bash
   git clone https://github.com/Mehdi-Sh20/react-calculator-app.git
   ```

2. Navigate to the project directory
    ```bash
    cd react-calculator-app
    ```

3. Install dependencies
    ```bash
    npm install
    ```

4. Start the development server
    ```bash
    npm run dev
    ```

5. Open the app in your browser

   http://localhost:5173

---

### 🔹 Folder Structure / File Overview

```text
calculator-app/
├── public/
├── src/
│   ├── assets/
│   │   └── screenshots/
│   ├── components/
│   │   ├── button-grid/
│   │   ├── buttons/
│   │   │   └── Buttons.jsx
│   │   ├── calc-button/
│   │   ├── calculator/
│   │   ├── display/
│   │   └── footer/
│   ├── hooks/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
└── README.md
```

---

### ⚙️ How It Works

- User input is stored as a raw expression array.
- The display shows a formatted version of the numbers.
- When "=" is pressed:
    - The expression is parsed into numbers and operators.
    - The expression is evaluated strictly from left to right, without standard operator precedence.
    - The result is rounded to 10 decimal places to reduce floating-point precision issues.
- After calculation:
    - Pressing a number starts a new calculation.
    - Pressing an operator continues from the result.

---

### 🔹 Behavior

Operations are evaluated strictly left-to-right, ignoring operator precedence.  
Example:

`2 + 3 * 4 = 20 (not 14)`

---

### 📸 Screenshots

#### Desktop Views

![Desktop Calculator View](src/assets/screenshots/desktop-calculator-view.jpg)
---
![Desktop Calculator Method](src/assets/screenshots/desktop-calculator-method.jpg)
---
![Division by Zero Result](src/assets/screenshots/desktop-calculator-division-zero-result.jpg)
---
#### Responsive Views

![Responsive Tablet View One](src/assets/screenshots/responsive-tablet-show-one.jpg)
---
![Responsive Tablet View Two](src/assets/screenshots/responsive-tablet-show-two.jpg)
---
![Responsive Mobile View One](src/assets/screenshots/response-mobile-calculator.jpg)
---
![Responsive Mobile View Two](src/assets/screenshots/responsive-mobile-show.jpg)
---
![Responsive Mobile View Three](src/assets/screenshots/response-mobile-method-calc-two.jpg)
