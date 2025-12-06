# AquaChopper 💧

> Your Personal Hydration Companion — Stay hydrated. Stay healthy.

A fully serverless hydration reminder and wellness companion built with modern cloud technologies.

![AquaChopper](https://img.shields.io/badge/AquaChopper-v1.0.0-00C2D1?style=for-the-badge)

---

## 🌊 Features

- **Water Tracking**: Log your water intake with quick presets or custom amounts
- **AI-Powered Messages**: Get personalized, encouraging hydration reminders using LangChain
- **Smart Reminders**: Schedule notifications that fit your lifestyle
- **Daily Summaries**: AI-generated summaries of your hydration progress
- **Beautiful UI**: Cute, friendly, anime-inspired design with smooth animations

---

## 🎨 Brand Colors

| Name       | Hex       | Usage      |
| ---------- | --------- | ---------- |
| Aqua Blue  | `#00C2D1` | Primary    |
| Soft White | `#FAFFFF` | Background |
| Coral Pink | `#FF8FA3` | Accents    |
| Navy       | `#073B4C` | Text       |

---

## 🏗 Tech Stack

### Backend

- **Runtime**: Node.js 18.x
- **Framework**: Express.js + serverless-http
- **AI**: LangChain with OpenAI
- **Database**: DynamoDB
- **Auth**: AWS Cognito
- **Notifications**: AWS SNS
- **Infrastructure**: Serverless Framework

### Frontend

- **Framework**: Next.js 14
- **Animations**: Framer Motion
- **Styling**: CSS Modules

---

## 📁 Project Structure

```
aqua-chopper/
├── backend/
│   ├── src/
│   │   ├── handlers/        # Lambda entry points
│   │   ├── routes/          # Express routes
│   │   ├── middlewares/     # Auth, rate limiting
│   │   ├── services/        # Business logic
│   │   ├── db/              # DynamoDB client
│   │   ├── ai/              # LangChain integration
│   │   │   └── prompts/     # AI prompt templates
│   │   └── utils/           # Validators, helpers
│   ├── resources/           # Modular serverless configs
│   │   ├── dynamodb.yml
│   │   ├── cognito.yml
│   │   ├── sns.yml
│   │   └── iam.yml
│   ├── tests/               # Unit tests
│   └── serverless.yml
│
└── frontend/
    ├── app/                 # Next.js pages
    │   ├── dashboard/
    │   ├── reminders/
    │   ├── settings/
    │   └── ai-messages/
    ├── components/          # React components
    ├── hooks/               # Custom hooks
    ├── lib/                 # API client
    └── styles/              # Global CSS
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- AWS CLI configured
- OpenAI API key

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env with your OpenAI API key

# Start local development
npm run dev
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy and configure environment
cp .env.example .env.local
# Edit with your backend URL and Cognito details

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deployment

### Deploy Backend

```bash
cd backend

# Deploy to dev
npm run deploy:dev

# Deploy to production
npm run deploy:prod
```

### Store OpenAI API Key in SSM

```bash
aws ssm put-parameter \
  --name "/aqua-chopper/dev/openai-api-key" \
  --value "your-openai-api-key" \
  --type SecureString
```

### Deploy Frontend

Build and deploy to your preferred hosting (Vercel, Amplify, etc.):

```bash
cd frontend
npm run build
```

---

## 🧪 Testing

```bash
cd backend

# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test
npm test -- --testPathPattern=reminder.test.js
```

---

## 📚 API Endpoints

| Method | Endpoint               | Description          |
| ------ | ---------------------- | -------------------- |
| POST   | `/auth/signup`         | Register new user    |
| POST   | `/auth/login`          | Authenticate user    |
| GET    | `/user/profile`        | Get user profile     |
| PUT    | `/user/settings`       | Update settings      |
| POST   | `/water/log`           | Log water intake     |
| GET    | `/water/today`         | Get today's logs     |
| POST   | `/reminder/create`     | Create reminder      |
| GET    | `/reminder/list`       | List reminders       |
| POST   | `/ai/generate-message` | Generate AI message  |
| GET    | `/ai/today-summary`    | Get daily AI summary |

---

## 🔒 Security

- Cognito JWT token validation
- Rate limiting on all endpoints
- Least privilege IAM roles
- Secrets stored in SSM Parameter Store
- CORS locked to frontend domain
- Input validation with Joi

---

## 🎯 AI Tones

| Tone           | Description                         |
| -------------- | ----------------------------------- |
| 🌸 Cute        | Playful, anime-inspired with emojis |
| 😊 Friendly    | Warm, conversational                |
| 💪 Encouraging | Motivational, uplifting             |
| 📢 Strict      | Direct, fact-based                  |

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file

---

## 💙 Slogans

- _"Your personal hydration companion."_
- _"Stay hydrated. Stay healthy."_
- _"Sip smart. Live better."_
- _"Hydration with heart."_

---

Built with 💧 by the AquaChopper Team
