# Abroad Support & Community Platform
> **"Go Abroad. Don't Go Alone."**

A modern, privacy-conscious community platform built for Indians planning to study or work abroad who may not have friends, relatives, or an existing support network in their destination country.

---

## 🎯 The Core Problem & Solution

A student may have admission, a visa, and a flight ticket, but still know no one in their destination city. They face daunting questions about finding safe housing, understanding public transit, selecting a mobile SIM, opening blocked/bank accounts, locating Indian groceries, and settling into their university.

**Abroad Support** connects aspirants with Indian seniors already living, studying, or working in their destination, matched by:
- 🇮🇳 **Indian Background:** State, District, City/Town, Native Languages
- 🌍 **Destination Abroad:** Country, Region, City
- 🎓 **Education:** University, Major / Course, Degree
- 💼 **Career:** Profession, Industry, Career Goals
- 🤝 **Voluntary Senior Support:** Opt-in assistance categories

---

## 🔒 Foundational Privacy Framework

The platform is explicitly designed **NOT** to be a public phone directory or address book:
1. **Zero Cold-Calling:** Phone numbers are never searchable or publicly listed.
2. **In-App First:** Chat requires a mutual connection request and acceptance.
3. **Explicit Consent Phone Exchange:** Members can choose between:
   - *Never share phone number* (strictly in-app)
   - *Share after connection*
   - *Allow peers to request phone access* (requiring manual approval)
4. **No Residential Addresses:** Only administrative cities and countries are stored.
5. **Multi-Tier Trust Badges:** Email, Phone, University Enrollment, and Identity Verified badges authenticate members without exposing private documentation.

---

## 🚀 Live Services & Architecture

| Tier | Technology | Port / URL |
|---|---|---|
| **Frontend SPA** | React 19, Vite, Tailwind CSS v4, Lucide Icons, Axios | `http://localhost:3000` |
| **Backend REST API** | Node.js, Express.js, JWT, bcryptjs, CORS | `http://localhost:5000` |
| **Realtime Gateway** | Socket.IO WebSockets | `http://localhost:5000/socket.io` |
| **Database** | MongoDB (Mongoose ODM) with automatic in-memory fallback | MongoDB / MongoMemoryServer |

---

## 🔑 Pre-Configured Demo Accounts (Ready to Test)

The database automatically seeds realistic Indian diaspora personas on first boot. You can log in with any persona below or use the one-click demo fill buttons on the Login page:

| Persona | Role | Email | Password | Scenario |
|---|---|---|---|---|
| **Aditya Rao** | Student / Aspirant | `student@abroadsupport.org` | `student123` | Hyderabad, Telangana 🇮🇳 → Munich, Germany 🇩🇪 (TUM MSc CS) |
| **Rahul K.** | Abroad Senior | `rahul.k@example.com` | `password123` | Hyderabad 🇮🇳 → Munich 🇩🇪 (Software Engineer, TUM Alumnus, Volunteer) |
| **Priya Sharma** | Abroad Senior | `priya.s@example.com` | `password123` | Amritsar, Punjab 🇮🇳 → Toronto, Canada 🇨🇦 (Operations Coordinator) |
| **Ananya Reddy** | Abroad Senior | `ananya.r@example.com` | `password123` | Warangal, Telangana 🇮🇳 → Dublin, Ireland 🇮🇪 (Data Analyst @ Trinity) |
| **Kiran Verma** | Abroad Senior | `kiran.v@example.com` | `password123` | Hyderabad, Telangana 🇮🇳 → Berlin, Germany 🇩🇪 (Frontend Developer) |
| **Safety Admin** | Platform Admin | `admin@abroadsupport.org` | `admin123` | Access `/admin` dashboard, verify badges, review reports |

---

## 💡 Key Features & User Journeys

### 1. "People Like You" Compatibility Matching
Evaluates compatibility between aspirants and abroad seniors using our rule-based scoring engine:
- Same Destination City: **+25 points**
- Same Destination Country: **+15 points**
- Same Indian City: **+15 points**
- Same Indian State: **+10 points**
- Shared Native Language: **+10 points**
- Same University: **+10 points**
- Course / Major Match: **+5 points**
- Career / Profession Match: **+5 points**
- Willing Newcomer Helper Bonus: **+5 points**

### 2. "I'm New Here" Concierge Hub
Dedicated newcomer assistance center. Students arriving in a destination can browse seniors volunteering in:
- 🏠 Accommodation Guidance
- 🚆 Public Transit & Commuting
- 📱 SIM Card & Mobile Setup
- 🏦 Student Banking & Blocked Accounts
- 🎓 University Prep
- 🛒 Indian Groceries & Spices
- 💼 Part-Time Jobs Guidance
- 🇮🇳 Indian Community & Cultural Meetups

### 3. In-App Private Chat & Contact Exchange
- Connections must be accepted before any messaging channel opens.
- Direct messaging is powered by real-time Socket.IO WebSockets with automatic reconnection and unread tracking.
- Inside the conversation header, connected peers can choose to securely reveal their contact number.

### 4. Experience Stories (Personal Experiences Disclaimer)
Members publish arrival guides and housing advice with mandatory personal experience disclaimers. The platform clearly distinguishes personal member experiences from official guarantees.

### 5. Admin & Safety Portal
Admins at `/admin` can:
- Track live platform statistics (students, seniors, active connections, help requests, reports).
- Search and moderate users with status toggles (`active`, `suspended`, `banned`).
- Toggle verification badges (`University Verified`, `Identity Verified`, `Phone Verified`).
- Triage abuse reports and take immediate disciplinary action.
- Manage standardized catalogs (Countries, Cities, Universities, Indian States).

---

## 🛠️ Quick Start Instructions

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation

1. **Clone or open the workspace:**
   ```bash
   cd "C:\Users\Lenovo\Desktop\Aboard support"
   ```

2. **Backend Setup:**
   ```bash
   cd server
   npm install
   # Start backend server (starts on http://localhost:5000)
   npm start
   ```
   *(Optional: If you have an external MongoDB or Atlas instance, create a `.env` file with `MONGODB_URI=your_connection_string`. If not provided, the embedded engine runs automatically!)*

3. **Frontend Setup:**
   ```bash
   cd ../client
   npm install
   # Start Vite frontend (starts on http://localhost:3000)
   npm run dev
   ```

4. **Visit the app in your browser:**
   Open `http://localhost:3000`

---

## 🛡️ Disclaimer
Abroad Support is a voluntary peer-to-peer community network. It is not an immigration agency, employment broker, or financial institution. Peer advice is provided based on individual personal experiences.
