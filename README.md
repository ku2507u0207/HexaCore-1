# MediQueue — Smart Patient Queue Management System

A production-ready hospital queue management system with AI-powered severity triage, real-time queue tracking, and a clean patient portal.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/mediqueue?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (HTTP-only cookies) |
| Language | TypeScript |
| Icons | Lucide React |
| Fonts | Sora + DM Sans (Google Fonts) |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Design tokens & global styles
│   ├── not-found.tsx               # 404 page
│   ├── error.tsx                   # Error boundary
│   ├── login/page.tsx              # Login
│   ├── register/page.tsx           # Registration
│   ├── dashboard/
│   │   ├── layout.tsx              # Sidebar + auth guard
│   │   ├── page.tsx                # Check-In form
│   │   ├── status/page.tsx         # Live queue (auto-polls 30s)
│   │   ├── assistant/page.tsx      # AI assessment sandbox
│   │   └── history/page.tsx        # Visit history
│   └── api/
│       ├── auth/
│       │   ├── register/route.ts
│       │   ├── login/route.ts
│       │   ├── logout/route.ts
│       │   └── me/route.ts
│       └── patient/
│           ├── checkin/route.ts
│           ├── history/route.ts
│           ├── queue/route.ts
│           └── [id]/route.ts       # Status update / cancel
├── components/ui/
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── Spinner.tsx
│   ├── Alert.tsx
│   ├── ProgressBar.tsx
│   ├── StatCard.tsx
│   └── index.ts                    # Barrel export
├── hooks/
│   ├── useAuth.ts                  # Auth state + redirect
│   ├── useQueue.ts                 # Live queue with polling
│   └── useHistory.ts               # Visit history
├── lib/
│   ├── db.ts                       # MongoDB connection (cached)
│   ├── auth.ts                     # JWT utilities
│   ├── utils.ts                    # cn() helper
│   └── aiAssessment.ts             # Rule-based triage engine
├── models/
│   ├── User.ts                     # Mongoose User model
│   └── Patient.ts                  # Mongoose Patient model
└── middleware.ts                   # Route protection
```

---

## 🧠 AI Assessment Engine

The severity engine (`src/lib/aiAssessment.ts`) is entirely rule-based — no external API required.

**Scoring breakdown (max 30 pts):**

| Factor | Max Points | Logic |
|--------|-----------|-------|
| Self-reported severity | 12 | Low=3, Moderate=7, High=12 |
| Symptom keyword match | 12 | Scans 60+ medical terms across 3 tiers |
| Department urgency | 6 | Emergency=5pts, General=1pt |

**Severity thresholds:**
- 0–9 pts → **Low** (45 min wait)  
- 10–19 pts → **Moderate** (25 min wait)  
- 20–30 pts → **High** (10 min wait)

---

## 🔐 Authentication Flow

1. Register/Login → JWT created → stored in HTTP-only cookie
2. Next.js middleware checks cookie on every `/dashboard` request
3. API routes verify JWT via `getUserFromRequest()`
4. Logout clears cookie via `POST /api/auth/logout`

---

## 🌐 API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out (clears cookie) |
| GET | `/api/auth/me` | Get current user |

### Patient
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/patient/checkin` | Submit check-in + AI assessment |
| GET | `/api/patient/history` | Get own visit history |
| GET | `/api/patient/queue` | Get live queue + own position |
| PATCH | `/api/patient/:id` | Cancel check-in |

---

## 🗄️ MongoDB Models

### User
```typescript
{ name, email, password (bcrypt), createdAt }
```

### Patient
```typescript
{
  userId, name, email, phone, dob,
  department, symptoms,
  severity, score, confidence, reasoning,
  estimatedWait, priority,
  status, assignedDoctor, queueNumber,
  createdAt, updatedAt
}
```

---

## 🎨 Design System

- **Primary font:** Sora (headings)
- **Body font:** DM Sans
- **Mono font:** JetBrains Mono
- **Primary color:** Teal-600 (`#0d9488`)
- **Accent:** Emerald-500 (`#10b981`)
- **Theme:** Clean clinical with mesh gradient backgrounds

---

## 🚢 Production Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
# Set env vars in Vercel dashboard
```

### Environment variables required:
- `MONGODB_URI` — MongoDB Atlas connection string
- `JWT_SECRET` — Random secret min 32 chars (use `openssl rand -base64 32`)
- `NEXT_PUBLIC_APP_URL` — Your deployed URL

---

## 📋 Features Checklist

- ✅ Landing page with hero + features + testimonials
- ✅ JWT auth (register, login, logout) with HTTP-only cookies
- ✅ Middleware-based route protection
- ✅ Patient check-in form with full validation
- ✅ Rule-based AI severity assessment (60+ keywords, 3 tiers)
- ✅ Live queue with 30s auto-polling + manual refresh
- ✅ Queue sorted by priority (High → Moderate → Low)
- ✅ Cancel active check-in from Live Status page
- ✅ Visit history with expandable AI reasoning
- ✅ AI Assistant sandbox to test the triage engine
- ✅ Responsive sidebar dashboard layout
- ✅ 404 and error boundary pages
- ✅ Reusable component library (Badge, Button, Card, etc.)
- ✅ TypeScript throughout (zero type errors)
- ✅ Successful production build
