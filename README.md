# Employee Dashboard

A modern Employee Dashboard built with React, TypeScript, and Tailwind CSS. The application provides employee management, attendance tracking, leave management, company announcements, and an AI-powered announcement summarizer through a clean, responsive interface.

## Live Demo

**Demo:** https://employee-dashboard-one-nu.vercel.app/

## GitHub Repository https://github.com/Tannu12344/Employee-Dashboard/

**Repository:** 

---

# Features

## Dashboard
- Employee overview
- Attendance statistics
- Leave summary
- Quick insights
- Responsive dashboard cards

## Attendance
- Attendance dashboard
- Attendance summary
- Calendar view
- Attendance history

## Leave Management
- Leave summary
- Leave request form
- Leave type selection
- Date validation

## Team Directory
- Employee cards
- Search employees
- Department filter
- Sorting
- Employee details modal
- Employee profile page

## Company Announcements
- Announcement cards
- Search announcements
- Category filter
- Pinned announcements
- Read More modal

## AI Announcement Summarizer
- AI-generated announcement summary
- Key action items
- Important dates
- Estimated reading time
- Graceful fallback when API key is unavailable

## User Experience
- Responsive design
- Dark mode
- Loading skeletons
- Empty states
- Accessible components

---

# Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Zustand
- Lucide React
- OpenAI-compatible API
- Mock JSON APIs

---

# Folder Structure

```
src
├── components
├── data
├── hooks
├── layouts
├── pages
├── providers
├── router
├── services
├── store
├── types
└── utils
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
VITE_OPENAI_API_KEY=your_api_key
```

If no API key is provided, the application automatically falls back to an intelligent mock summarizer.

---

# AI Tools Used

This project was developed with assistance from AI coding tools.

- Claude
- ChatGPT

AI assistance was used for:
- Component scaffolding
- Code generation
- Architecture guidance
- Refactoring
- Documentation
- UI improvements

All generated code was reviewed, integrated, tested, and adapted manually.

---

# Assumptions

- Backend APIs are mocked using local JSON files.
- Employee data is stored in-memory for demonstration purposes.
- Attendance and leave statistics are sample values.
- AI summarization uses a mock fallback when an API key is unavailable.

---

# Trade-offs

- No authentication backend.
- No persistent database.
- Mock APIs instead of real REST endpoints.
- Employee profile statistics are demonstration values.

---

# Future Improvements

- Authentication
- Role-based access control
- Real backend integration
- Real-time notifications
- Calendar integration
- Export reports
- Unit and integration tests
- Internationalization (i18n)

---

# Author

**Tannu Singh**

Frontend Developer

GitHub: https://github.com/Tannu12344

LinkedIn: https://www.linkedin.com/in/tannu-singh-14b13620b/

Email: tannusingh8597@gmail.com

---

# License

This project was developed as a Frontend Assignment.
