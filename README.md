# chat-in

A lightweight, real-time one-to-one messaging platform built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.IO.

Users can create accounts, log in, browse other users, start conversations, exchange text and image messages in real time, update their profile picture, see online presence, toggle sound effects, and receive a welcome email after signup.

Deployment link :- https://chat-g9ly.onrender.com
---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Core Flows](#core-flows)
  - [Authentication Flow](#authentication-flow)
  - [Signup Flow](#signup-flow)
  - [Login Flow](#login-flow)
  - [Logout Flow](#logout-flow)
  - [Profile Update Flow](#profile-update-flow)
  - [Message History Flow](#message-history-flow)
  - [Send Message Flow](#send-message-flow)
- [Client Architecture](#client-architecture)
- [Chat Page Layout](#chat-page-layout)
- [Real-Time Socket Architecture](#real-time-socket-architecture)
- [Backend Routes](#backend-routes)
- [Database Models](#database-models)
- [Security & Infrastructure](#security--infrastructure)
- [Server Startup Sequence](#server-startup-sequence)
- [Environment Variables](#environment-variables)
- [Build & Development](#build--development)
- [UI & Design](#ui--design)
- [Known Implementation Gaps & Risks](#known-implementation-gaps--risks)
- [Contributing / Modifying This Project](#contributing--modifying-this-project)

---

## Tech Stack

### Frontend

| Package | Purpose |
|---|---|
| React 19 | UI library |
| Vite | Build tool / dev server |
| React Router | Client-side routing |
| Zustand | Global state management |
| Axios | REST API calls |
| Socket.IO Client | Real-time events |
| Tailwind CSS + DaisyUI | Styling and UI components |
| lucide-react | Icons |
| react-hot-toast | Toast notifications |
| Browser Audio APIs | Keyboard, click, and notification sounds |

### Backend

| Package | Purpose |
|---|---|
| Node.js (ES modules) | Runtime |
| Express 5 | HTTP server / routing |
| MongoDB + Mongoose | Database and ODM |
| Socket.IO | Real-time server |
| jsonwebtoken | JWT authentication |
| bcryptjs | Password hashing |
| cookie-parser | JWT cookie parsing |
| cors | Cross-origin requests with credentials |
| dotenv | Environment variable loading |
| Cloudinary | Image upload/storage |
| Resend | Transactional welcome emails |
| Arcjet | Rate limiting, bot detection, security rules |

---

## Project Structure

```
chat-in/
├── Client/
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── lib/
│           └── axios.js
└── Server/
    └── ... (routes, controllers, models, middleware, lib)
```

### `Client/src/main.jsx`
- Bootstraps the React application.
- Imports global CSS.
- Wraps the app in `StrictMode` and `BrowserRouter`.

### `Client/src/App.jsx`
- Performs the initial authentication check on load.
- Displays a full-page loader while authentication is being verified.
- Defines application routes:
  - `/` → `ChatPage` (authenticated users only)
  - `/login` → `LoginPage` (unauthenticated users only)
  - `/signup` → `SignUpPage` (unauthenticated users only)
- Redirects authenticated users away from `/login` and `/signup`.
- Redirects unauthenticated users to `/login`.
- Renders `react-hot-toast` notifications globally.
- Provides the shared dark visual background, grid pattern, cyan/pink accents, and animated layout container.

### `Client/src/lib/axios.js`
- Defines the shared Axios instance used across the app.
- Base URL: `http://localhost:4000/api` in development, `/api` in production.
- Sends cookies with every request via `withCredentials: true`.

---

## Core Flows

### Authentication Flow

1. The user opens the frontend.
2. `App.jsx` calls `useAuthStore.checkAuth()`.
3. The client sends `GET /api/auth/check`.
4. The server reads the JWT from the `jwt` cookie.
5. `auth.middleware.js` verifies the JWT using `JWT_SECRET`.
6. The server loads the user from MongoDB (password excluded).
7. On success, the frontend stores the authenticated user in Zustand.
8. The auth store opens a Socket.IO connection using the same cookie.
9. The user is routed to `ChatPage`.
10. On failure, the user is routed to `LoginPage`.

### Signup Flow

**Frontend**
- `SignUpPage` collects `fullName`, `email`, and `password`.
- Calls `useAuthStore.signup(formData)`.
- Sends `POST /api/auth/signup`.
- On success: updates `authUser`, connects the socket, shows a success toast.

**Backend**
- `auth.controller.js`:
  1. Trims the name.
  2. Normalizes the email to lowercase.
  3. Validates required fields.
  4. Validates full name length (2–50 characters).
  5. Requires passwords of at least 6 characters.
  6. Validates email format via regular expression.
  7. Checks whether the email already exists.
  8. Hashes the password with bcryptjs (10 salt rounds).
  9. Saves the `User` document.
  10. Creates a JWT containing the user ID.
  11. Stores the JWT in an HTTP-only cookie.
  12. Returns public user fields only.
  13. Sends a welcome email via Resend after the response is sent.

### Login Flow

**Frontend**
- `LoginPage` collects `email` and `password`.
- Calls `useAuthStore.login(formData)`.
- Sends `POST /api/auth/login`.
- On success: stores `authUser`, connects Socket.IO, shows a success toast.

**Backend**
- Finds the user by email.
- Compares the submitted password against the bcrypt hash.
- Returns a generic "invalid credentials" response on failure (no user enumeration).
- Creates a 7-day JWT.
- Sends the token via the `jwt` HTTP-only cookie.
- Returns the user ID, name, email, and profile picture.

> ⚠️ Unlike signup, login does **not** currently normalize the email to lowercase before lookup. See [Known Implementation Gaps](#known-implementation-gaps--risks).

### Logout Flow

1. Client sends `POST /api/auth/logout`.
2. Server clears the JWT cookie (empty value, `maxAge: 0`).
3. Client clears `authUser`.
4. Client disconnects the Socket.IO connection.
5. Online-user state is cleared locally.
6. A success toast is displayed.

### Profile Update Flow

1. `ProfileHeader` lets the user select a new image.
2. `FileReader` converts the image to a base64 data URL.
3. Client sends `PUT /api/auth/update-profile` with `profilePic` (or `profilePicture`).
4. `protectRoute` verifies the requesting user.
5. Cloudinary uploads the base64 image.
6. The returned secure URL is saved to the user's `profilePic` field.
7. The updated user (password excluded) is returned.
8. The auth store replaces `authUser` with the updated user.

### Message History Flow

1. User selects a contact.
2. `ChatContainer` calls `getMessagesByUserId()`.
3. Client requests `GET /api/messages/:id`.
4. Server queries messages where the current user and selected user appear as sender/receiver in either direction.
5. Messages are sorted by `createdAt` ascending.
6. Server returns the conversation.
7. Client renders the messages.
8. `ChatContainer` registers a Socket.IO listener for future messages.
9. The listener is removed when the selected user changes or the component unmounts.

### Send Message Flow

**Frontend**
- `MessageInput` supports both text and image messages.
- Images are converted to base64 previews via `FileReader`.
- An optimistic temporary message is created and shown immediately, before the server responds.
- Client sends `POST /api/messages/send/:receiverId`.
- On server response, the temporary message is replaced with the saved MongoDB message.
- On failure, the optimistic message is removed and an error toast is shown.

**Backend**
- `message.controller.js`:
  1. Reads `text` and `image` from the request body.
  2. Requires at least one of `text` or `image`.
  3. Prevents users from messaging themselves.
  4. Verifies the receiver exists.
  5. If an image is present, uploads the base64 image to Cloudinary.
  6. Creates a `Message` document (`senderId`, `receiverId`, `text`, `image` URL).
  7. Saves the message to MongoDB.
  8. Looks up the receiver's active socket.
  9. Emits `newMessage` to the receiver.
  10. Returns the saved message to the sender.

---

## Client Architecture

The frontend is component-based, with two Zustand stores driving global state.

### `useAuthStore`
- `authUser`
- Authentication loading state
- Login/signup loading state
- Socket.IO instance
- `onlineUsers`
- `checkAuth()`
- `signup()`
- `login()`
- `logout()`
- `updateProfile()`
- `connectSocket()`
- `disconnectSocket()`

### `useChatStore`
- `allContacts`
- `chats`
- `messages`
- `activeTab`
- `selectedUser`
- Loading states
- Sound preference
- `getAllContacts()`
- `getMyChatPartners()`
- `getMessagesByUserId()`
- `sendMessage()`
- `subscribeToMessages()`
- `unsubscribeFromMessages()`
- `toggleSound()`
- `setActiveTab()`
- `setSelectedUser()`

---

## Chat Page Layout

`ChatPage` is the main authenticated screen.

**Layout**
- Left sidebar: `ProfileHeader`, `ActiveTabSwitch`, and either `ChatsList` or `ContactList`.
- Right panel: `ChatContainer` when a user is selected, otherwise `NoConversationPlaceholder`.
- `BorderAnimatedContainer` provides the shared animated border and layout styling.

**Sidebar**
- `ProfileHeader` — shows the current user's avatar and name; allows profile picture upload, logout, and sound toggle.
- `ActiveTabSwitch` — switches between previous conversations and all contacts.
- `ChatsList` — calls `GET /api/messages/chats`; shows users with an existing message relationship, with online/offline status from `onlineUsers`.
- `ContactList` — calls `GET /api/messages/contacts`; shows every other registered user.

**ChatContainer**
- Loads the conversation whenever `selectedUser` changes.
- Calls `GET /api/messages/:userId`.
- Subscribes to the `newMessage` Socket.IO event.
- Displays messages chronologically — sent messages align right, received align left.
- Auto-scrolls to the newest message.
- Shows loading skeletons while history loads.
- Shows `NoChatHistoryPlaceholder` when no messages exist.
- Renders `MessageInput` for composing new messages.
- Pressing **Escape** closes the current conversation.

---

## Real-Time Socket Architecture

Socket.IO is initialized in `lib/socket.js`, wrapping the Express HTTP server.

### Socket Authentication
- `socketauth.middleware.js` reads the JWT from the Socket.IO handshake cookie.
- Verifies the token and loads the user from MongoDB.
- Stores the authenticated user on `socket.user` and `socket.userId`.
- Invalid or missing authentication rejects the connection.

### Online Presence
- Connected users are tracked in an in-memory `userSocketMap` (user ID → one socket ID).
- On connect, the server broadcasts `getOnlineUsers`.
- On disconnect, the server removes the user and re-broadcasts the updated list.
- The client stores this list in `useAuthStore.onlineUsers`.
- `ChatsList`, `ContactList`, and `ChatHeader` all consume this list to render online/offline indicators.

### Message Events
- The server emits `newMessage` to the receiver's socket only.
- The client listens only for messages from the currently selected user.
- Duplicate messages are filtered out by checking the message ID.
- Notification audio plays if sound is enabled.

---

## Backend Routes

### Authentication (`/api/auth`)

| Method | Route | Auth Required |
|---|---|---|
| POST | `/signup` | No |
| POST | `/login` | No |
| POST | `/logout` | No |
| PUT | `/update-profile` | Yes (`protectRoute`) |
| GET | `/check` | Yes (`protectRoute`) |

Arcjet protection is applied globally to this router.

### Messages (`/api/messages`)

| Method | Route | Auth Required |
|---|---|---|
| GET | `/contacts` | Yes |
| GET | `/chats` | Yes |
| GET | `/:id` | Yes |
| POST | `/send/:id` | Yes |

All message routes use both Arcjet protection and `protectRoute`.

---

## Database Models

### User

| Field | Type | Notes |
|---|---|---|
| `fullName` | String | Required |
| `email` | String | Required, unique |
| `password` | String | Optional — bcrypt hash |
| `profilePic` | String | Defaults to empty string |
| `googleId` | String | Defaults to empty string (unused — see gaps) |
| `createdAt` / `updatedAt` | Date | Auto-managed timestamps |

### Message

| Field | Type | Notes |
|---|---|---|
| `senderId` | ObjectId | Required, references `User` |
| `receiverId` | ObjectId | Required, references `User` |
| `text` | String | Optional, trimmed, max 2,000 chars |
| `image` | String | Optional Cloudinary URL |
| `createdAt` / `updatedAt` | Date | Auto-managed timestamps |

Conversations are **not** stored as separate documents — they're reconstructed on demand by querying `Message` for any document where the two users appear as sender/receiver in either direction.

---

## Security & Infrastructure

- Passwords hashed with **bcryptjs**.
- JWTs stored in **HTTP-only cookies** (not accessible to client-side JS).
- CORS configured for the client origin with credentials enabled.
- Express JSON and URL-encoded body limits set to **10 MB**.
- **Arcjet** provides shielding, bot detection, spoofed-bot detection, and sliding-window rate limiting.
- All protected REST routes require a valid JWT.
- Socket connections require the same JWT cookie used by REST.
- Password fields are excluded from most user API responses.
- Images are stored in **Cloudinary**, not as raw data in MongoDB.

---

## Server Startup Sequence

1. `dotenv` loads environment variables.
2. Express and Socket.IO are initialized.
3. Middleware is registered, in order:
   - JSON parser
   - URL-encoded parser
   - `cookie-parser`
   - CORS
4. Authentication and message routes are mounted.
5. In production, the server serves `Client/dist` as static files.
6. The server falls back to `Client/dist/index.html` for unmatched frontend routes.
7. MongoDB connection is established.
8. The HTTP server starts listening on `ENV.PORT`.

---

## Environment Variables

Create a `.env` file in `Server/` with the following:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
CLIENT_URL=http://localhost:5173

RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=you@example.com
EMAIL_FROM_NAME=chat-in

CLOUDINAY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINAY_API_KEY=your_cloudinary_api_key
CLOUDINAY_API_SECRET=your_cloudinary_api_secret

ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development
```

> ⚠️ **Note:** The Cloudinary variable names intentionally use the spelling `CLOUDINAY_*` (missing an "R") to match the current codebase. Do not "correct" these unless you also update every reference in the source.

---

## Build & Development

### Root `package.json` scripts (typical flow)
- Installs `Server` dependencies.
- Installs `Client` dependencies.
- Builds the `Client`.
- Starts the `Server`.

### Development

```bash
# Terminal 1 — backend
cd Server
npm install
npm run start
# runs on http://localhost:4000

# Terminal 2 — frontend
cd Client
npm install
npm run dev
# runs on http://localhost:5173
```

### Production

```bash
# Build the frontend
cd Client
npm run build

# Start the backend in production mode
cd ../Server
NODE_ENV=production npm run start
```

In production, the backend serves the compiled frontend directly from `Client/dist`.

---

## UI & Design

- Dark slate visual theme with cyan highlights.
- Animated gradient borders (`BorderAnimatedContainer`).
- Responsive two-column authentication screens.
- Two-panel chat interface (sidebar + conversation view).
- DaisyUI avatar, tab, and chat bubble styling.
- Loading skeletons for users and messages.
- Toast notifications for success/failure states.
- Profile image fallbacks when no picture is set.
- Keyboard, mouse-click, and notification sound effects (toggleable).
- Responsive behavior hides the auth illustration on smaller screens.

---

## Known Implementation Gaps & Risks

These are current limitations in the codebase which will be fixed in near future:

- **Email notifications are signup-only.** There's no email notification for new chat messages.
- **Single-socket-per-user presence.** `userSocketMap` supports only one active socket per user, so multiple open tabs/devices can overwrite each other's presence.
- **Disconnect race condition.** An older socket disconnecting after a newer one has replaced it can incorrectly remove the newer socket's presence mapping.
- **No empty-state for `ContactList`.**
- **`ProfileHeader` always shows the current user as online locally**, regardless of actual socket presence state.

---

## Contributing / Modifying This Project

When modifying chat-in, please preserve the following unless a requirement explicitly calls for a change:

- Existing **REST API contracts** (routes, request/response shapes).
- **Zustand store boundaries** (`useAuthStore` vs. `useChatStore` responsibilities).
- The **cookie-based JWT authentication model**.
- **Socket.IO event names** (`newMessage`, `getOnlineUsers`, etc.).
- **MongoDB relationships** between `User` and `Message`.
- The **Tailwind/DaisyUI visual language** already established across the app.
