import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
  useNavigate,
} from "react-router-dom";
import {
  UserAuthContextProvider,
  useUserAuth,
} from "./context/UserAuthContext";
import { useState, useEffect } from "react";
import "./App.css";

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb';

import {
  Layout,
  Login,
  ForgotPassword,
  forgotPasswordLoader,
  loginLoader,
  Signup,
  signupLoader,
  ErrorPage,
  IndividualCard,
  Updates,
  Homepage,
  Feedback,
  About,
  Footer,
  MetaData,
  resendLoader,
  ScrollToTop,
} from "./components/CustomComponents";
import UserDashboard from "./user/dashboard/UserDashboard";
import Widget from "./user/dashboard/Widget";
import ProtectedRoute from "./ProtectedRoute";
import UserDashBoardLayout from "./user/dashboard/Layout";
import Career from "./user/dashboard/Career/Career";
import Loader from "./components/globals/Loader/Loader";
import ResendEmailVerification from "./pages/verification/ResendEmailVerification";
import VerifyEmailPage from "./pages/verification/VerifyEmailPage";

import { auth } from "../firebase";
import { ToastContainer, toast } from "react-toastify";
import { UserContextProvider } from "./context/UserContext";

// Discord & Blogs redirects
function DiscordRedirect() {
  window.location.href = "https://discord.gg/bsbBytBqBc";
  return (
    <>
      <MetaData path="discord" />
      <div className="flex flex-col justify-center items-center h-[60vh] antialiased">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-blue-500 border-r-2 border-b-2"></div>
        <h1 className="text-2xl ml-4">Redirecting to Discord</h1>
      </div>
    </>
  );
}
function BlogsRedirect() {
  window.location.href = "https://blogs.digitomize.com";
  return (
    <>
      <MetaData path="blogs" />
      <div className="flex flex-col justify-center items-center h-[60vh] antialiased">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-blue-500 border-r-2 border-b-2"></div>
        <h1 className="text-2xl ml-4">Redirecting to Blogs</h1>
      </div>
    </>
  );
}

// Logout component
function Logout() {
  const navigate = useNavigate();
  const user = useUserAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    try {
      await auth.signOut();
      toast.success("Logged out successfully");
      navigate("/login?message=Logged out successfully");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Logout failed");
      navigate("/error");
    } finally {
      setIsLoggingOut(false);
    }
  }

  useEffect(() => {
    if (user) {
      handleLogout();
      setIsLoggingOut(true);
    } else {
      navigate("/login?message=You are not logged in");
    }
  }, [isLoggingOut]);

  return (
    <div>
      {isLoggingOut ? (
        <div className="flex flex-col justify-center items-center h-[60vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-blue-500 border-r-2 border-b-2"></div>
          <h1 className="text-2xl ml-4">Logging out..</h1>
        </div>
      ) : (
        <div>Logout completed.</div>
      )}
    </div>
  );
}

// Router
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route errorElement={<ErrorPage />}>
      <Route path="/" element={<Layout />}>
        <Route index element={<Homepage />} />
        <Route path="login" element={<Login />} loader={loginLoader} />
        <Route path="logout" element={<Logout />} />
        <Route path="signup" element={<Signup />} loader={signupLoader} />
        <Route path="forgot-password" element={<ForgotPassword />} loader={forgotPasswordLoader} />
        <Route path="resend-email-verification" element={<ResendEmailVerification />} loader={resendLoader} />
        <Route path="user-email-verification" element={<VerifyEmailPage />} />
        <Route path="home" element={<Homepage />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="contact" element={<About />} />
        <Route path="about" element={<About />} />
        <Route path="discord" element={<DiscordRedirect />} />
        <Route path="blogs" element={<BlogsRedirect />} />
        <Route path="contests/:vanity" element={<IndividualCard />} />
      </Route>
      <Route path="/u" element={<ProtectedRoute />}>
        <Route path="dashboard">
          <Route index element={<UserDashboard />} />
          <Route path="widgets" element={<Widget />} />
          <Route element={<UserDashBoardLayout />}>
            <Route path="career" element={<Career />} />
          </Route>
        </Route>
      </Route>
    </Route>
  )
);

// App component with global loader
function App() {
  const [isLoading, setIsLoading] = useState(false);

  // Optional: simulate initial loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <UserAuthContextProvider>
      <UserContextProvider>
        <ToastContainer />
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
          {/* Show loader on page load or when isLoading is true */}
          {isLoading && <Loader />}
          <RouterProvider router={router} context={{ setIsLoading }} />
        </LocalizationProvider>
        <ScrollToTop toid={"root"} h={1} />
      </UserContextProvider>
    </UserAuthContextProvider>
  );
}

export default App;
