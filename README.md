# HyperFlash ⚡

**A high-performance, low-latency crypto trading interface.**

> **Assignment Submission for Eterna**
> * **Live Demo:** [Click here to view Deployment](https://hyperflash-dashboard.vercel.app)
> * **Video Demo:** [YouTube Link Here]

---

## 🚀 Project Overview

HyperFlash is a next-generation trading dashboard designed for speed and reliability. It features real-time market data updates, a dynamic order book, and interactive charting, mimicking the experience of institutional-grade crypto exchanges.

The application is built with a **Mobile-First** approach, ensuring a seamless experience across desktop terminals and mobile devices.

### Key Features
* **Real-Time Order Book:** Simulates high-frequency trading with visual "flicker" updates to indicate price movement.
* **Live WebSocket Feeds:** Connects to a custom Node.js WebSocket server for sub-millisecond data transmission.
* **Dynamic Charting:** Interactive price history visualization using lightweight canvas rendering.
* **Market Overview:** Live ticker updates for multiple assets (BTC, ETH, SOL, etc.).
* **Optimized Performance:** Zero layout shift and minimized re-renders using efficient state management.

---

## 🛠️ Tech Stack

* **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **State Management:** [Zustand](https://github.com/pmndrs/zustand)
* **Real-Time:** Native WebSockets (`ws`)
* **Deployment:**
    * **Frontend:** Vercel (Edge Network)
    * **WebSocket Server:** Render (Node.js Runtime)

---

## 🏗️ Architecture & Design Decisions

### 1. Split Deployment Strategy
Since Vercel Serverless Functions do not support persistent WebSocket connections, I decoupled the application into two parts:
* **Frontend (Vercel):** Serves the static assets and React application.
* **Backend (Render):** Hosts a dedicated Node.js WebSocket server (`ws-server.ts`) to maintain persistent connections with clients.

### 2. State Management with Zustand
I chose **Zustand** over Redux or Context API for three reasons:
* **Performance:** Zustand allows components to subscribe to specific slices of state. This prevents the entire app from re-rendering every time a single price changes, which is critical for a high-frequency trading UI.
* **Simplicity:** It eliminates the boilerplate of Redux while maintaining type safety.
* **Transient Updates:** It handles rapid state mutations from the WebSocket feed efficiently.

### 3. Client-Side Order Book Generation
To optimize bandwidth, the WebSocket server broadcasts the *current price* and *trend*. The heavy lifting of generating the specific Order Book depth (bids/asks) is offloaded to the client.
* **Benefit:** Reduces server load and network latency.
* **Visuals:** The client calculates spreads dynamically to create realistic "flickering" effects common in institutional terminals.

### 4. Tailwind CSS for Layout
Used standard Tailwind utility classes to ensure:
* **Responsiveness:** Grid and Flex layouts adapt gracefully from 1600px screens down to mobile.
* **Theming:** Consistent "Dark Mode" palette (Slate-950/Cyan-500) matching the HyperFlash brand identity.

---

## 💻 Local Development Setup

If you wish to run this locally:

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/rjnpratik/hyperflash-dashboard.git](https://github.com/rjnpratik/hyperflash-dashboard.git)
    cd hyperflash-dashboard
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run the WebSocket Server (Terminal 1)**
    ```bash
    npx tsx server/ws-server.ts
    ```
    *Server will start on ws://localhost:8080*

4.  **Run the Frontend (Terminal 2)**
    *Note: You may need to update `useStore.ts` to point to `ws://localhost:8080` instead of the production Render URL.*
    ```bash
    npm run dev
    ```

5.  **Open Browser**
    Visit `http://localhost:3000`

---

## ✅ Deliverables Checklist

- [x] **GitHub Repo:** Clean commit history, no sensitive files.
- [x] **Working Deployment:** Vercel (Frontend) + Render (WebSocket).
- [ ] **YouTube Video:** [Link Here]
- [x] **Documentation:** Design decisions and setup guide.

---

*Built by Pratik for the Eterna Frontend Assessment.*