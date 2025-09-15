# MERN User CRUD Application

A basic MERN stack application for user management with Create, Read, and Delete operations.

## Features

- ✅ Add users with first name, last name, and date of birth
- ✅ Date picker for selecting date of birth
- ✅ View all users in a table format
- ✅ Delete users with confirmation
- ✅ Age calculation based on date of birth
- ✅ Responsive design with Tailwind CSS
- ✅ Form validation
- ✅ Loading states and error handling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd ideazone
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Environment Configuration

Create a `.env` file in the backend directory (already created):
```env
MONGO_URL=mongodb://localhost:27017/user-crud
CLIENT_URL=http://localhost:5173
PORT=5000
```

**Note:** Make sure MongoDB is running on your system. If you're using MongoDB Atlas, replace the MONGO_URL with your Atlas connection string.

## Running the Application

### 1. Start the Backend Server
```bash
cd backend
npm run dev
```
The backend server will start on `http://localhost:5000`

### 2. Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will start on `http://localhost:5173`

## API Endpoints

- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `DELETE /api/users/:id` - Delete a user by ID

## Project Structure

```
ideazone/
├── backend/
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── controller/
│   │   └── userController.js  # User business logic
│   ├── model/
│   │   └── User.js        # User schema
│   ├── routes/
│   │   └── userRoutes.js  # User routes
│   ├── .env              # Environment variables
│   └── server.js         # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserForm.jsx    # User creation form
│   │   │   └── UserList.jsx    # User list display
│   │   ├── services/
│   │   │   └── api.js          # API service functions
│   │   └── App.jsx             # Main application component
│   └── package.json
└── README.md
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

### Frontend
- React
- Vite
- Tailwind CSS
- React DatePicker
- Axios

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Fill out the user form with:
   - First Name
   - Last Name
   - Date of Birth (using the date picker)
3. Click "Add User" to save the user
4. View all users in the table on the right
5. Click "Delete" to remove a user (with confirmation)

## Features in Detail

- **Form Validation**: All fields are required and validated
- **Date Picker**: User-friendly date selection with year/month dropdowns
- **Age Calculation**: Automatically calculates and displays user age
- **Responsive Design**: Works on desktop and mobile devices
- **Loading States**: Shows loading indicators during API calls
- **Error Handling**: Displays user-friendly error messages
- **Confirmation Dialogs**: Asks for confirmation before deleting users

## Troubleshooting

1. **MongoDB Connection Issues**: Ensure MongoDB is running and the connection string is correct
2. **CORS Errors**: Check that the CLIENT_URL in .env matches your frontend URL
3. **Port Conflicts**: Make sure ports 5000 and 5173 are available

## Future Enhancements

- User update/edit functionality
- Search and filter users
- Pagination for large user lists
- User authentication
- Data export functionality
