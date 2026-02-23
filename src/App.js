import './App.css';

import { AuthContext } from './context/AuthContext';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'

import { useContext, useEffect, useState } from 'react';
import { getProjectsByOwnerId } from './services/ProjectService';
import { getIssuesByCreator } from './services/IssueService';
import { getIssuesByUserId } from './services/UserService';
import ViewAllProject from './components/GetAllProjects';
import ViewProjectsByOwnerId from './components/ViewProjectsByOwnerId';
import ViewIssuesByAssigneeId from './components/ViewIssuesByAssigneeId';
import ViewIssuesByOwnerId from './components/ViewIssuesByOwnerId';
import LoginForm from './components/LoginForm';
import CreateProject from './components/CreateProject';
import EditProject from './components/EditProject';
import CreateIssue from './components/CreateIssue';
import EditIssue from './components/EditIssue';
import OwnerDashboard from './components/OwnerDashboard';
import AssigneeDashboard from './components/AssigneeDashboard';
import SignUpForm from './components/SignUpForm';

function NavBar() {
  const { isLoggedIn, user, ctxLogout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const roleValue = user?.role ?? user?.userRole;
  const [projectCount, setProjectCount] = useState(0);
  const [ownerIssueCount, setOwnerIssueCount] = useState(0);
  const [assigneeIssueCount, setAssigneeIssueCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const loadOwnerCounts = async (userId) => {
      try {
        const [projects, issues] = await Promise.all([
          getProjectsByOwnerId(userId),
          getIssuesByCreator(userId)
        ]);
        if (!isMounted) return;
        setProjectCount(Array.isArray(projects) ? projects.length : 0);
        setOwnerIssueCount(Array.isArray(issues) ? issues.length : 0);
      } catch (error) {
        if (!isMounted) return;
        setProjectCount(0);
        setOwnerIssueCount(0);
      }
    };

    const loadAssigneeCounts = async (userId) => {
      try {
        const issues = await getIssuesByUserId(userId);
        if (!isMounted) return;
        setAssigneeIssueCount(Array.isArray(issues) ? issues.length : 0);
      } catch (error) {
        if (!isMounted) return;
        setAssigneeIssueCount(0);
      }
    };

    if (isLoggedIn && user?.userId !== undefined && user?.userId !== null) {
      if (roleValue === 0) {
        loadOwnerCounts(user.userId);
      } else if (roleValue === 1) {
        loadAssigneeCounts(user.userId);
      }
    } else {
      setProjectCount(0);
      setOwnerIssueCount(0);
      setAssigneeIssueCount(0);
    }

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn, roleValue, user?.userId, location.pathname]);

  const handleLogout = () => {
    ctxLogout();
    navigate('/');
  }

  return (
    <nav className="app-sidebar">
      <Link to={roleValue === 0 ? "/owner" : "/assignee"} className="app-sidebar-brand">Issue Tracking System</Link>
      <div className="app-sidebar-links">
        {isLoggedIn && roleValue === 0 && (
          <>
            <div className="app-sidebar-summary">
              <div>Projects created: {projectCount}</div>
              <div>Issues created: {ownerIssueCount}</div>
            </div>
            <Link to="/owner/add-project" className="app-sidebar-link">Add Project</Link>
            <Link to="/owner/my-projects" className="app-sidebar-link">My Projects</Link>
            <Link to="/owner/add-issue" className="app-sidebar-link">Add Issue</Link>
            <Link to="/owner/my-issues" className="app-sidebar-link">My Issues</Link>
          </>
        )}

        {isLoggedIn && roleValue === 1 && (
          <>
            <div className="app-sidebar-summary">
              <div>Issues assigned: {assigneeIssueCount}</div>
            </div>
            <Link to="/assignee/issues" className="app-sidebar-link">View Issues</Link>
          </>
        )}
      </div>
      <div className="app-sidebar-footer">
        {isLoggedIn && user && (
          <div className="app-sidebar-user">
            {user.profile && (
              <img src={user.profile} alt="Profile" style={{ width: 40, height: 40, borderRadius: '50%', marginRight: '8px', border: '2px solid #eee', objectFit: 'cover' }} />
            )}
            <span style={{ color: '#555', fontSize: '13px', whiteSpace: 'nowrap' }}> {user.name} ({roleValue === 0 ? 'owner' : 'assignee'})</span>
          </div>
        )}

        {isLoggedIn && (
          <button 
            onClick={handleLogout}
            className="app-sidebar-logout"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

function AppLayout() {
  const { isLoggedIn, user } = useContext(AuthContext);
  const location = useLocation();
  const roleValue = user?.role ?? user?.userRole;
  const isLoginRoute = location.pathname === '/login' || location.pathname === '/';

  return (
    <div className="app-shell">
      {!isLoginRoute && isLoggedIn && <NavBar />}
      <div className='container app-content'>
        <Routes>
          <Route path='/' element={<LoginForm />} />
          <Route path='/owner' element={isLoggedIn && roleValue === 0 ? <OwnerDashboard /> : <LoginForm />} />
          <Route path='/owner/add-project' element={isLoggedIn && roleValue === 0 ? <CreateProject /> : <LoginForm />} />
          <Route path='/owner/my-projects' element={isLoggedIn && roleValue === 0 ? <ViewProjectsByOwnerId /> : <LoginForm />} />
          <Route path='/owner/edit-project/:projectId' element={isLoggedIn && roleValue === 0 ? <EditProject /> : <LoginForm />} />
          <Route path='/owner/add-issue' element={isLoggedIn && roleValue === 0 ? <CreateIssue /> : <LoginForm />} />
          <Route path='/owner/my-issues' element={isLoggedIn && roleValue === 0 ? <ViewIssuesByOwnerId /> : <LoginForm />} />
          <Route path='/owner/edit-issue/:issueId' element={isLoggedIn && roleValue === 0 ? <EditIssue /> : <LoginForm />} />
          <Route path='/owner/projects' element={isLoggedIn && roleValue === 0 ? <ViewAllProject /> : <LoginForm />} />
          <Route path='/signup' element={<SignUpForm />} />
          <Route path='/assignee' element={isLoggedIn && roleValue === 1 ? <AssigneeDashboard /> : <LoginForm />} />
          <Route path='/assignee/issues' element={isLoggedIn && roleValue === 1 ? <ViewIssuesByAssigneeId /> : <LoginForm />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
