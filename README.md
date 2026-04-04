# 🚀 MACS Website

The official website for **MACS (MEC Association of Computer Science Students)**, developed for our college.  
This platform showcases events, resources, and provides a space for students to explore, learn, and connect.

---

## 🛠️ Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or above)
- [Python](https://www.python.org/) (v3.10 or above)
- `pip` and `virtualenv`

---

### Clone the Repository

```bash
git clone https://github.com/your-username/MACS.git
cd MACS
```

---

## 💻 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The React app will be live at `http://localhost:5173`

---

## 🐍 Backend Setup

```bash
cd backend
```

**Create and activate a virtual environment:**

```bash
python -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate
```

**Install dependencies:**

```bash
pip install -r requirements.txt
```

**Run migrations:**

```bash
python manage.py makemigrations content
python manage.py migrate
```

**After migrate, load the initial content:**

**Note: The images for Events and Team are in ' /MACS/backend/media '**

```bash
python manage.py loaddata content_data.json
```

**Create an admin user** (to access the Django admin panel):

```bash
python manage.py createsuperuser
```

**Start the backend server:**

```bash
python manage.py runserver 0.0.0.0:8000
```

The API will be live at `http://localhost:8000`  
Django admin panel: `http://localhost:8000/admin`

---

## 📁 Project Structure

```
macs-website/
├── frontend/          # React + Vite + Tailwind
│   └── src/
│       ├── pages/
│       ├── components/
│       └── hooks/
└── backend/           # Django + Django REST Framework
    ├── content/       # Models, views, serializers
    ├── macs/          # Project settings and URLs
    └── manage.py
```

---

## 🔗 API Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/about/` | Who are we description |
| `GET /api/team/` | Team members with photos |
| `GET /api/events/` | Past events |

---
## ✨ Features

- 📅 Display past and upcoming events  
- 📚 Access event resources and materials  
- 🖼️ Dynamic event carousel with images  
- 👥 Team members showcase section  
- 🔗 Social media integration  
- ⚡ Smooth, responsive UI for all devices  
- 🔄 API-driven content from backend  
---

## 🛠️ Tech Stack

### 🎨 Frontend
- Vite  
- React  
- Tailwind CSS  

### ⚙️ Backend
- Django  
- Django REST Framework (API)

---

# 📸 Screenshots

### 🏠 Homepage Overview
<img width="1920" height="1080" alt="Screenshot From 2026-04-04 20-12-12" src="https://github.com/user-attachments/assets/12f0875a-6f95-46af-a756-3512dbdeb3a1" />

### 🎯 About Section
<img width="1920" height="1080" alt="Screenshot From 2026-04-04 20-12-22" src="https://github.com/user-attachments/assets/7edb10e5-99ec-495f-b1b6-4545c2263f58" />

### 🖼️ Event Carousel
<img width="1920" height="1080" alt="Screenshot From 2026-04-04 20-12-26" src="https://github.com/user-attachments/assets/f7e90da5-48a7-4e3c-8e53-4297932c0016" />

### 📚 Team Section
<img width="1920" height="1080" alt="Screenshot From 2026-04-04 20-12-30" src="https://github.com/user-attachments/assets/8b4a0ec4-04c4-4670-9af7-d487fb3e0390" />

### 📚 Join Us
<img width="1920" height="1080" alt="Screenshot From 2026-04-04 20-12-40" src="https://github.com/user-attachments/assets/8563d36b-978e-491b-9813-8f37c5684361" />


### 📱 Responsive / Mobile View
<img width="344" height="718" alt="Screenshot From 2026-04-04 20-23-23" src="https://github.com/user-attachments/assets/ed5c01fd-794d-48ac-a8d9-66a330501073" />
<img width="344" height="718" alt="Screenshot From 2026-04-04 20-23-42" src="https://github.com/user-attachments/assets/96f07d92-fd89-4c7a-88d4-5030fc1a6ef1" />
<img width="344" height="718" alt="Screenshot From 2026-04-04 20-23-51" src="https://github.com/user-attachments/assets/988c7722-7843-4ef3-802b-7642dba0e983" />

