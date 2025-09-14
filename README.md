# Inteliq - Frontend Chat Application

This project is a responsive, single-page chat application built as a take-home assignment for a Frontend Intern position. The goal was to replicate a Figma design, implementing both the UI and the client-side functionality of a modern chat interface, similar to applications like ChatGPT or Gemini.

The application features a clean, two-column layout, real-time message exchange simulation, and centralized state management, all built with a modern React technology stack.

## Features

-   **Pixel-Perfect UI**: The user interface is built to be a close match to the provided Figma designs, using Material-UI for components.
-   **Responsive Design**: The layout is fully responsive and optimized for screens ranging from mobile to desktop.
-   **Two Main Screens**:
    -   **New Chat**: A welcome screen where users can start a conversation using prompt suggestions.
    -   **Active Chat**: A conversation view that displays the ongoing message history.
-   **Client-Side Logic**: The entire chat flow is managed on the frontend using Zustand, with no backend required.
-   **Simulated Chat**: User messages appear instantly, and the assistant provides a predefined placeholder response after a short, simulated delay to mimic a real interaction.
-   **State Management**: Centralized and efficient state management is handled by Zustand.

## Tech Stack

-   **Framework**: React
-   **Language**: TypeScript
-   **UI Library**: Material-UI (MUI)
-   **State Management**: Zustand

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm (or yarn) installed on your system.
-   Node.js (v14 or later recommended)
-   npm (v6 or later recommended)

### Installation & Setup

1.  **Clone the repository** to your local machine:
    ```sh
    git clone <your-repository-url>
    ```
2.  **Navigate into the project directory**:
    ```sh
    cd inteliq
    ```
3.  **Install the dependencies**:
    ```sh
    npm install
    ```

### Running the Application

Once the dependencies are installed, you can run the application in development mode with the following command:

```sh
npm start