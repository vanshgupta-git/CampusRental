# Campus Rentals - College Rental Marketplace

A modern, full-featured web application for college campus-based item rentals. Students can lend and borrow items within their college community using a points-based or monetary system.

## 🎯 Core Features

### 🔐 Authentication System
- **College-only access** - Validates `@college.edu` email domain
- Sign up, login, and password reset flows
- Session persistence using localStorage
- Protected routes for authenticated users

### 👤 User Profile
- Editable profile with name, branch, and year
- Rating system (5-star scale)
- Points balance display
- Activity statistics (items listed, rented, lent)
- Transaction history

### 📦 Give on Rent (Lender Side)
**My Listings Page:**
- View all listed items
- Toggle item availability
- Accept/reject rental requests
- Edit and manage listings

**Add Item Page:**
- Item details form (name, description, category, condition)
- Auto-calculated points (80% of price)
- Availability date range
- Image upload placeholder

### 🛍️ Take on Rent (Borrower Side)
**Browse Page:**
- Search functionality
- Filter by category
- Sort by price, rating, or recency
- Card-based item display with images

**Item Detail Page:**
- Full item information
- Owner details and rating
- Rental request dialog
- Choice between points or money payment

### 💬 Query Broadcast System
- Post queries for needed items
- Broadcast notifications to all users
- Mark queries as urgent
- Category tagging
- Response system for queries

### 🪙 Points & Rewards
- Points wallet with balance tracking
- Earn points by:
  - Lending items
  - Watching ads (simulated)
  - Welcome bonus (100 pts)
- Spend points to rent items
- Transaction history (earn/spend)
- Milestone badges (Bronze, Silver, Gold, Platinum)

### 🔔 Notifications
- Real-time notification system
- Types: queries, rental requests, points earned
- Unread/read status
- Mark as read functionality

## 📁 Project Structure

```
src/app/
├── components/
│   ├── ui/              # Reusable UI components (shadcn)
│   ├── Layout.tsx       # Main layout with navigation
│   └── ...
├── context/
│   ├── AuthContext.tsx  # Authentication state management
│   └── AppContext.tsx   # App-wide state (items, queries, etc.)
├── pages/
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── ForgotPassword.tsx
│   ├── Home.tsx         # Dashboard
│   ├── Browse.tsx       # Take on Rent
│   ├── ItemDetail.tsx
│   ├── MyListings.tsx   # Give on Rent
│   ├── AddItem.tsx
│   ├── Profile.tsx
│   ├── Queries.tsx
│   ├── Points.tsx
│   └── Notifications.tsx
├── types.ts             # TypeScript interfaces
├── mock-data.ts         # Sample data
├── routes.tsx           # React Router configuration
└── App.tsx              # Root component
```

## 🎨 Design System

### Color Scheme
- **Primary**: Blue to Purple gradient (`from-blue-600 to-purple-600`)
- **Success**: Green tones
- **Warning**: Yellow/Orange
- **Danger**: Red

### UI Features
- **Glassmorphism**: Backdrop blur with semi-transparent cards
- **Smooth animations**: Motion library for transitions
- **Responsive design**: Mobile-first approach
- **Dark mode support**: Built-in theme switching
- **Modern gradients**: Soft shadows and rounded corners

### Key Components
- Cards with glassmorphic backgrounds
- Gradient buttons and badges
- Avatar fallbacks with gradients
- Progress bars for milestones
- Toast notifications (Sonner)

## 🔧 Technical Stack

- **Frontend**: React 18.3.1 + TypeScript
- **Routing**: React Router 7.13.0
- **Styling**: Tailwind CSS v4.1
- **UI Components**: Radix UI primitives
- **Animations**: Motion (Framer Motion)
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Build Tool**: Vite

## 🚀 How It Works

### Authentication Flow
1. User visits the app → redirected to `/login`
2. Must use `@college.edu` email
3. On successful login → stored in localStorage
4. Session persists across refreshes
5. Protected routes check for authentication

### Rental Flow (Borrower)
1. Browse available items or search
2. Click item → view details
3. Click "Request to Rent"
4. Select dates and payment method (points/money)
5. Request sent to owner
6. Item marked as unavailable (demo)

### Rental Flow (Lender)
1. Click "List an Item"
2. Fill form with item details
3. Item appears in "My Listings"
4. Receive rental requests
5. Accept/reject requests
6. Earn points when rented

### Query System
1. User posts query (e.g., "Need calculator")
2. Query broadcasted as notification to all users
3. Other users can respond
4. Helps find items quickly

### Points System
1. Start with 100 welcome points
2. Earn by lending items or watching ads
3. Spend to rent items instead of money
4. Track in transaction history
5. Unlock badges at milestones

## 📊 State Management

### AuthContext
- Current user data
- Login/signup/logout functions
- User updates (profile, points)

### AppContext
- Items list
- Queries and responses
- Notifications
- Transactions
- Rental requests
- CRUD operations for all entities

### Local Storage
- `currentUser` - persisted session

## 🎭 Mock Data

The app includes realistic mock data:
- 3 sample users (different branches/years)
- 6 sample items (various categories)
- 2 sample queries with responses
- Transaction history
- Notifications

## 🌟 Key UX Features

1. **Instant feedback** - Toast notifications for all actions
2. **Real-time updates** - State changes reflect immediately
3. **Search & filter** - Easy item discovery
4. **Visual hierarchy** - Clear information architecture
5. **Smooth animations** - Delightful micro-interactions
6. **Empty states** - Helpful messages when no data
7. **Loading states** - Button states during operations
8. **Confetti effects** - Celebration on earning points

## 🔒 Security Considerations (Production)

Current implementation is demo-focused. For production:

- Replace localStorage with secure session management
- Add backend API with proper authentication
- Implement JWT tokens or session cookies
- Add input validation and sanitization
- Use environment variables for sensitive data
- Implement rate limiting
- Add CSRF protection
- Secure file uploads
- Add payment gateway integration

## 🚀 Getting Started

The app is already configured and running. Simply:

1. Visit the login page
2. Enter any email ending with `@college.edu`
3. Enter any password (demo mode)
4. Explore the platform!

**Demo Accounts:**
- rahul.sharma@college.edu
- priya.patel@college.edu
- arjun.mehta@college.edu

## 🎯 Future Enhancements

- Real-time chat between users
- Image upload functionality
- Advanced search filters
- Rental calendar view
- Rating and review system implementation
- Payment gateway integration
- Push notifications
- Mobile app (React Native)
- Admin dashboard
- Analytics and insights

---

**Built with ❤️ for college students by students**
