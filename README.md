# **SavvyTech \- Senior Frontend Assignment**

This is a solution for the SavvyTech List Management Interface technical assignment. The goal was to build a clean, reliable, and high-performance React application for managing a list of items, demonstrating senior-level engineering practices.

*(Please replace the above with a screenshot of your running application)*

## **✨ Features**

* **Create Items:** Add new items with a title and subtitle via a modal form.  
* **Read Items:** Display a list of all items, sorted by the most recently created.  
* **Update Items:** Edit existing items using the same modal form, pre-filled with data.  
* **Delete Items:** Remove items from the list with a confirmation prompt.  
* **Data Persistence:** Application state is saved to localStorage, preserving the list across browser refreshes.  
* **Form Validation:** Implemented (as per bonus requirement) using zod for robust, schema-based validation.  
* **Fully Responsive:** Modern UI designed to work seamlessly on all device sizes.  
* **High Performance:** Optimized for large lists using React.memo and useCallback.

## **🚀 Tech Stack & Design Philosophy**

This project was built not just to *work*, but to be **maintainable, scalable, and performant**. The choices below reflect a commitment to modern, senior-level frontend architecture.

* **Framework:** [React](https://reactjs.org/) (v18) with Functional Components and Hooks.  
* **Build Tool:** [Vite](https://vitejs.dev/) (for blazing fast HMR and optimized builds).  
* **Language:** [TypeScript](https://www.typescriptlang.org/) (for robust type-safety and developer experience).  
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (for a utility-first, modern, and responsive UI).  
* **Form Management:** [React Hook Form](https://react-hook-form.com/) (for performant, hook-based form state management).  
* **Schema Validation:** [Zod](https://zod.dev/) (for schema-first validation, perfectly complementing TypeScript).  
* **Testing:** [Vitest](https://vitest.dev/) \+ [React Testing Library](https://testing-library.com/) (for fast, user-centric unit and integration tests).  
* **Icons:** [Lucide React](https://lucide.dev/) (for clean, lightweight SVG icons).  
* **Utilities:** uuid for unique item keys.

## **🏛️ Architectural Highlights**

The code is structured to be easily understood, tested, and extended.

1. **Clean Architecture (Component Structure):**  
   * src/components/ui: Contains generic, "dumb" UI components (e.g., Button, Modal, Input). These are highly reusable and have no business logic.  
   * src/components/features: Contains "smart" components that orchestrate the application's logic (e.g., ItemManagement, ItemForm).  
   * This separation makes the codebase easy to navigate and test.  
2. **Optimized State & Performance:**  
   * **Custom Hook:** A useLocalStorage hook was created to abstract and manage data persistence, providing a clean API to the ItemManagement component.  
   * **Memoization:** React.memo is used on ItemCard to prevent re-renders of list items that haven't changed.  
   * **Referential Equality:** useCallback is used for event handlers (onEdit, onDelete) passed to ItemList, ensuring the memoized ItemCard components don't re-render unnecessarily.  
3. **Accessibility (a11y):**  
   * The native \<dialog\> element is used for the modal, providing out-of-the-box keyboard navigation (e.g., closing with Escape).  
   * Proper aria-label attributes are used on icon buttons for screen readers.  
4. **Robust Testing:**  
   * The entire application flow (Create, Read, Update, Delete) is covered by a user-centric integration test in ItemManagement.test.tsx.  
   * All individual components are unit-tested to ensure their logic and rendering are correct.

## **📁 Folder Structure**

src/  
|-- components/  
|   |-- features/  
|   |   \`-- item/         \# Components related to the "item" feature  
|   |       |-- ItemCard.tsx  
|   |       |-- ItemForm.tsx  
|   |       |-- ItemList.tsx  
|   |       \`-- ItemManagement.tsx  
|   |-- ui/               \# Reusable, "dumb" UI components  
|   |   |-- Button.tsx  
|   |   |-- IconButton.tsx  
|   |   |-- Input.tsx  
|   |   \`-- Modal.tsx  
|-- hooks/  
|   \`-- useLocalStorage.ts  \# Custom hook for state persistence  
|-- test/  
|   \`-- setup.ts          \# Vitest setup file (mocks)  
|-- types/  
|   \`-- index.ts          \# Global type definitions and Zod schemas  
|-- utils/  
|   \`-- formatDate.ts     \# Simple utility functions  
|-- App.tsx  
|-- main.tsx  
\`-- index.css

## **🏁 Available Scripts**

To run this project locally:

1. **Install dependencies:**  
   npm install

2. **Run the development server:**  
   npm run dev

   (Open [http://localhost:5173](https://www.google.com/search?q=http://localhost:5173) to view it in the browser)  
3. **Run tests (headless):**  
   npm test

4. **Run tests with UI:**  
   npm run test:ui

5. **Build for production:**  
   npm run build  