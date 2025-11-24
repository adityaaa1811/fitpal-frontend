import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardHeader from './components/DashboardHeader.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import PlanGeneratorPage from './pages/PlanGenerator.jsx';
import Profile from './pages/Profile.jsx';
import PlanView from './pages/PlanView.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import History from './pages/History.jsx'; // Added import
import Chatbot from './pages/Chatbot.jsx';
import WorkoutSession from './pages/WorkoutSession.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { GroqProvider } from './context/GroqContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

function PrivateRoute({ children }) {
	const { isAuthenticated } = useAuth();
	return isAuthenticated ? children : <Navigate to="/" replace />;
}

export default function App() {
	return (
		<AuthProvider>
			<GroqProvider>
				<ThemeProvider>
					<div className="min-h-screen flex flex-col bg-background text-text-main transition-colors duration-300">
						<DashboardHeader />
						<main className="flex-1">
							<Routes>
								<Route path="/" element={<Navigate to="/dashboard" replace />} />
								<Route path="/generate" element={<PlanGeneratorPage />} />
								<Route path="/plan" element={<PlanView />} />
								<Route path="/login" element={<Login />} />
								<Route path="/register" element={<Register />} />
								<Route path="/dashboard" element={<Dashboard />} />
								<Route path="/history" element={<History />} />
								<Route path="/workout" element={<WorkoutSession />} />
								<Route path="/chatbot" element={<Chatbot />} />
								<Route
									path="/profile"
									element={
										<PrivateRoute>
											<Profile />
										</PrivateRoute>
									}
								/>
							</Routes>
						</main>
						<Footer />
					</div>
				</ThemeProvider>
			</GroqProvider>
		</AuthProvider>
	);
}
