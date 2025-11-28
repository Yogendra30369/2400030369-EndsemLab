import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const nav = useNavigate();

  const logout = ()=>{
    localStorage.removeItem("studentAuth");
    nav("/");
  };

  return(
    <>
      <div className="dashboard-header">
        Student Dashboard
      </div>

      <div className="dashboard">

        <div className="card">
          <h3>Your Profile</h3>
          <p><b>Name:</b>Yogendra</p>
          <p><b>ID:</b>2400030369</p>
          <p><b>Course:</b> B.Tech Computer Science</p>
        </div>

        <div className="card">
          <h3>Notifications</h3>
          <ul>
            <li>Assignment 3 is due on Monday</li>
            <li>College Fest registration is now open</li>
            <li>Internal marks will be released soon</li>
          </ul>
        </div>

        <div className="card">
          <h3>Quick Links</h3>
          <ul>
            <li>View Study Materials</li>
            <li>Check Timetable</li>
            <li>Upcoming Exams</li>
          </ul>
        </div>

        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>
    </>
  );
}
