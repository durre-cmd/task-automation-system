
# Task Automation System

Automate intern task assignment and reminders to enhance productivity.


## **Project Overview**

**Objective:**
Automate intern task assignments and reminders to improve efficiency and ensure timely completion.

**Features:**

* Frontend React task list with task creation, status updates, and notifications
* Backend Node/Express server with MongoDB
* Cron job for automated task reminders via email
* Admin dashboard for progress tracking (completed vs pending tasks)
* Separate CSS files for easy styling
* Safe email testing using **Ethereal Email** (no real email required)

**Outcome:**
Boost intern productivity by ensuring timely task reminders and efficient tracking.

---

## **Project Structure**

```
task-automation-system/
├─ backend/
│  ├─ src/
│  │  ├─ server.js
│  │  ├─ routes/
│  │  │  └─ taskRoutes.js
│  │  ├─ controllers/
│  │  │  └─ taskController.js
│  │  └─ models/
│  │     └─ taskModel.js
│  ├─ .env
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ pages/
│  │  │  ├─ TaskList.js
│  │  │  └─ AdminDashboard.js
│  │  ├─ css/
│  │  │  ├─ App.css
│  │  │  └─ TaskList.css
│  │  └─ App.js
│  └─ package.json
└─ README.md
```

---

## **Dependencies**

### Backend

* Node.js v22+
* Express.js
* Mongoose
* CORS
* Dotenv
* Nodemailer
* Node-cron
* Nodemon (dev)

Install backend dependencies:

```bash
cd backend
npm install
```

### Frontend

* React.js
* Axios
* React Router DOM
* React Toastify

Install frontend dependencies:

```bash
cd frontend
npm install
```

---

## **Setup Instructions**

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd task-automation-system
```

---

### 2. Setup Backend

1. Navigate to backend folder:

```bash
cd backend
```

2. Create `.env` file:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskAutomation
```

> Note: Email credentials are **not required** because Ethereal Email is used for testing.

3. Start backend server:

```bash
npm run dev
```

✅ You should see: `Server running`

---

### 3. Setup Frontend

1. Navigate to frontend folder:

```bash
cd frontend
```

2. Start React frontend:

```bash
npm start
```

✅ Browser opens at `http://localhost:3000`

---

## **How to Use**

### Task Creation

1. Go to **Tasks** page (`/`)
2. Fill in:

   * Title
   * Description
   * Assigned Email (any email for testing)
   * Due Date
3. Click **Create Task**
4. Toast notification: `Task created and email sent`
5. Terminal prints Ethereal email link → open it to view the email

---

### Task Status Update

* Click **Mark Completed** in task list
* Task status updates
* Admin dashboard progress updates automatically

---

### Admin Dashboard

* Navigate to `/admin`
* View:

  * Total tasks
  * Completed tasks
  * Pending tasks
  * All tasks listed with status

---

### Automated Reminders

* Cron job sends email reminders for pending tasks daily at 9 AM
* For testing, you can temporarily set cron to run every minute in `taskController.js`:

```javascript
cron.schedule('* * * * *', async () => { ... });
```

---

### Reset All Tasks (Optional)

* Add a temporary route in `taskRoutes.js`:

```javascript
router.delete('/reset', async (req, res) => {
  const Task = require('../models/taskModel');
  await Task.deleteMany({});
  res.json({ message: 'All tasks deleted' });
});
```

* Visit: `http://localhost:5000/api/tasks/reset` to delete all tasks.

---

## **Testing Checklist**

1. Backend running ✅
2. Frontend running ✅
3. Create task → terminal shows Ethereal email link ✅
4. View task in task list ✅
5. Update task status → completed ✅
6. Admin dashboard shows progress ✅
7. Cron job sends automated reminder email ✅

---

## **Screenshots**

* Backend running terminal 

![](screenshots/image13.png)


* Task creation form 

 ![](screenshots/image12.png)


* Toast notifications and Task list after creation 

![](screenshots/image10.png)


* Ethereal email preview 

 ![](screenshots/image9.png)


* Status update and admin dashboard 

 ![](screenshots/image5.png)


![](screenshots/image6.png)


* Automated reminder email via cron job 

 ![](screenshots/image7.png)

---

## **Notes**

* Backend: `http://localhost:5000`
* Frontend: `http://localhost:3000`
* Cron schedule can be customized in `taskController.js`
* All styling is in **separate CSS files** for easy customization

## **License**
This project is licensed under the MIT License.