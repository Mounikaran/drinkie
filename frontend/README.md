# 💧 Drinkie - Your Friendly Hydration Companion

A beautiful, mobile-first water tracking application built with Next.js 16, featuring AI-powered motivation and a cute, wellness-oriented design.

## ✨ Features

- **📱 Mobile-First Design** - Optimized for mobile devices with a native app feel
- **🔐 Complete Authentication** - Signup, login, and email verification
- **📊 Progress Tracking** - Visual progress circles and daily goal tracking
- **🤖 AI Integration** - Motivational messages and daily summaries
- **⏰ Smart Reminders** - Customizable water intake reminders
- **📈 Detailed Logs** - Track and manage your hydration history
- **⚙️ Personalization** - Custom daily goals and notification preferences
- **🎨 Beautiful UI** - Soft animations and friendly design

## 🎨 Brand Colors

- **Aqua Blue** - `#00C2D1` (Primary)
- **Soft White** - `#FAFFFF` (Background)
- **Coral Pink** - `#FF8FA3` (Accent)
- **Navy** - `#073B4C` (Text)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running (see backend folder)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/drinkie.git
   cd drinkie/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your backend API URL:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-api-url.com
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js 16 app directory
│   ├── auth/              # Authentication pages
│   │   ├── login/
│   │   ├── signup/
│   │   └── verify/
│   ├── dashboard/         # Main dashboard
│   ├── logs/              # Water logs management
│   ├── reminders/         # Reminder settings
│   ├── ai/                # AI assistant page
│   ├── settings/          # User settings
│   ├── layout.js          # Root layout
│   ├── page.js            # Home redirect
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── AquaButton.jsx
│   ├── AquaCard.jsx
│   ├── InputField.jsx
│   ├── ProgressCircle.jsx
│   ├── AIMessageBubble.jsx
│   ├── WaterLogCard.jsx
│   ├── ReminderCard.jsx
│   ├── BottomNavBar.jsx
│   └── ProtectedRoute.jsx
├── hooks/                 # Custom React hooks
│   ├── useAuth.js
│   └── useAPI.js
├── lib/                   # Utility libraries
│   ├── api.js             # API functions
│   ├── auth.js            # Auth context
│   └── axiosInstance.js   # HTTP client
└── styles/                # Additional styles
```

## 🔌 API Integration

The app integrates with a backend API for:

- **Authentication**: Signup, login, email verification
- **User Management**: Profile updates, settings
- **Water Logging**: CRUD operations for water intake
- **Reminders**: CRUD operations for hydration reminders
- **AI Features**: Motivational messages and daily summaries

### API Endpoints Used

```
POST /auth/signup
POST /auth/login  
POST /auth/verify
POST /auth/resend-code
GET  /user/profile
PUT  /user/profile
PUT  /user/settings
POST /water/log
GET  /water/logs
GET  /water/logs/today
PUT  /water/logs/:id
DELETE /water/logs/:id
GET  /reminders
POST /reminders
PUT  /reminders/:id
DELETE /reminders/:id
PATCH /reminders/:id/toggle
GET  /ai/motivational
GET  /ai/daily-summary
```

## 🎯 Key Features Implemented

### 🔐 Authentication Flow
- Complete signup with email verification
- Secure login with token management
- Protected routes with automatic redirects
- Persistent authentication state

### 📱 Mobile-First Navigation
- Bottom tab navigation (Home, Logs, Add, Reminders, Settings)
- Floating action button for quick water logging
- Gesture-friendly interactions
- Smooth page transitions

### 📊 Dashboard
- Daily progress visualization
- AI motivational messages
- Today's water logs preview
- Goal achievement celebrations

### 📈 Logs Management
- Chronological water intake history
- Date filtering capabilities
- Edit and delete functionality
- Intake statistics and averages

### ⏰ Smart Reminders
- Custom time and message settings
- Day-of-week scheduling
- Enable/disable toggles
- Friendly reminder management UI

### 🤖 AI Assistant
- Daily motivational messages
- Personalized hydration summaries
- Helpful tips and insights
- Refreshable content

### ⚙️ Settings & Personalization
- Customizable daily goals
- Notification preferences
- Profile management
- Goal presets for different lifestyles

## 🎨 Design Philosophy

- **Friendly & Encouraging**: Cute emojis, soft colors, positive messaging
- **Wellness-Oriented**: Focus on health and habit building
- **Mobile-Native Feel**: Bottom navigation, touch-optimized interactions
- **Smooth Animations**: Framer Motion for delightful micro-interactions
- **Accessibility**: Proper contrast, clear typography, intuitive navigation

## 🛠 Technologies Used

- **Frontend**: Next.js 16, React 19
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **HTTP Client**: Axios with interceptors
- **State Management**: React Context + Zustand
- **Date Handling**: date-fns
- **Icons**: React Icons (Feather)
- **Notifications**: React Hot Toast

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard

3. **Deploy**
   - Automatic deployments on every push to main
   - Preview deployments for pull requests

### Environment Variables for Production

```
NEXT_PUBLIC_API_URL=https://your-production-api.com
```

## 📱 Mobile App Feel

The app is designed to feel like a native mobile application:

- **No sidebar navigation** - Uses bottom tabs instead
- **Touch-optimized interactions** - Large touch targets, swipe gestures
- **Mobile-first responsive design** - Optimized for portrait orientation
- **App-like animations** - Smooth transitions and micro-interactions
- **Native-style components** - Bottom sheets, floating buttons, cards

## 🎯 Future Enhancements

- **Offline support** with service workers
- **Push notifications** for reminders
- **Social features** like sharing achievements
- **Gamification** with badges and streaks
- **Health app integration** (Apple Health, Google Fit)
- **Dark mode** support
- **Internationalization** (i18n)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💧 Stay Hydrated!

Built with ❤️ to help you maintain healthy hydration habits. Remember to drink water regularly and take care of your health!

---

**Drinkie** - Your friendly companion for a healthier, more hydrated life! 🌟