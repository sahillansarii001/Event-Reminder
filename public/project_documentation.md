# Event Reminder App Documentation

## 1️⃣ Name
**Event Reminder App**

## 2️⃣ Description
A premium, responsive, dashboard-style web application designed to help users schedule and manage their upcoming events. Replacing generic layouts with a sleek split-screen UI, the application ensures that users can view their timeline and add new events simultaneously. It dynamically scales from mobile to widescreen, offering a native app-like experience with smooth scrolling and robust past-date validations.

## 3️⃣ Requirements
*   **Core Framework:** Next.js (Server Infrastructure)
*   **UI Implementation:** Pure HTML DOM & Vanilla Embedded JavaScript
*   **Styling:** Tailwind CSS (for modern utility-class styling, responsive design, and dark mode support)
*   **Icons:** Inline SVG paths for robust zero-dependency iconography
*   **Environment:** Node.js (v18+)

## 4️⃣ API Information
*   **Browser APIs:**
    *   `crypto.randomUUID()`: Utilized to assign secure, collision-free unique IDs to newly created events natively.
    *   `Date()`: Extensively used to parse temporal data, enforce chronological order (sorting), and validate event times against the current local system clock.
    *   `document.getElementById()` and Native DOM Events: Entire app runs completely natively in the browser context via DOM targeting.
*   *Note: This application currently operates completely autonomously using Vanilla Javascript DOM Manipulation without external third-party network APIs.*
