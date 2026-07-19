# Yellow.ai Conversation Inbox

A responsive Conversation Inbox application built using React, TypeScript, and Vite. The application allows users to view conversations, search, filter, and manage conversation status.

## Features

- View list of conversations
- Search conversations by customer name, subject, or message
- Filter conversations by Priority
- Filter conversations by Status
- View conversation details
- Assign conversations
- Resolve conversations
- Responsive user interface
- Interactive conversation cards with status and priority badges

## Tech Stack

- React
- TypeScript
- Vite
- CSS

## Project Structure

```
src/
│
├── api/
├── components/
│   ├── ConversationCard.tsx
│   ├── ConversationDetails.tsx
│   ├── ConversationList.tsx
│   ├── EmptyState.tsx
│   ├── ErrorState.tsx
│   ├── FilterBar.tsx
│   ├── Header.tsx
│   ├── Loading.tsx
│   └── SearchBar.tsx
│
├── data/
│   └── conversations.ts
│
├── hooks/
├── pages/
├── styles/
├── types/
│   └── conversation.ts
│
├── utils/
│
├── App.tsx
└── main.tsx
```

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate to the project folder

```bash
cd conversation-inbox
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm run dev
```

Build the application

```bash
npm run build
```

## Demo

The application includes mock conversation data and demonstrates:

- Search functionality
- Priority filtering
- Status filtering
- Conversation selection
- Assign and Resolve actions
- Responsive layout

## Future Improvements

- Backend API integration
- Authentication
- Real-time updates
- Pagination
- Dark mode

## Author

**Akshata Mugali**
