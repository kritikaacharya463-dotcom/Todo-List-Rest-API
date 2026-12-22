import { useContext } from 'react';
import { AuthContext } from '../context/authContext';

export default function Dashboard() {
  const { logout } = useContext(AuthContext);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to the dashboard!</p>
      <button type="button" onClick={logout}>Logout</button>
    </div>
  );
}