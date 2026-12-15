import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import CoursesList from "./pages/Courses/CoursesList";
import CourseDetails from "./pages/CourseDetails/CourseDetails";
import TasksList from "./pages/Tasks/TasksList";
import TaskDetails from "./pages/TaskDetails/TaskDetails";
import Profile from "./pages/Profile/Profile";
import NotFound from "./pages/NotFound/NotFound";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="courses" element={<CoursesList />} />
            <Route path="courses/:id" element={<CourseDetails />} />
            <Route path="tasks" element={<TasksList />} />
            <Route path="tasks/:id" element={<TaskDetails />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
