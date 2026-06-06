import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import useLogout from "../hooks/useLogout";
import { useNavigate } from "react-router-dom";

// change this to render url when deploying
var API = "https://visitor-backend-5etq.onrender.com/api";

function Dashboard() {
  var { user } = useAuth();
  var { doLogout } = useLogout();
  var navigate = useNavigate();

  var [visitors, setVisitors] = useState([]);
  var [name, setName] = useState("");
  var [email, setEmail] = useState("");
  var [phone, setPhone] = useState("");
  var [purpose, setPurpose] = useState("");
  var [hostName, setHostName] = useState("");
  var [error, setError] = useState(null);
  var [selectedPass, setSelectedPass] = useState(null);

  // getting token from user object to send with requests
  var token = user ? user.token : null;

  useEffect(function() {
    // if not logged in send to login page
    if (!user) {
      navigate("/login");
      return;
    }
    loadVisitors();
  }, []);

  function loadVisitors() {
    axios.get(API + "/visitors", {
      headers: { authorization: "Bearer " + token }
    })
      .then(function(res) {
        setVisitors(res.data);
      })
      .catch(function(err) {
        setError("could not load visitors");
      });
  }

  function addVisitor() {
    // checking all fields are filled
    if (!name || !email || !phone || !purpose || !hostName) {
      alert("please fill all fields");
      return;
    }

    axios.post(API + "/visitors",
      {
        name: name,
        email: email,
        phone: phone,
        purpose: purpose,
        hostName: hostName
      },
      { headers: { authorization: "Bearer " + token } }
    )
      .then(function(res) {
        // adding new visitor to the top of the list
        setVisitors([res.data, ...visitors]);
        // clearing the form
        setName("");
        setEmail("");
        setPhone("");
        setPurpose("");
        setHostName("");
      })
      .catch(function(err) {
        setError("could not add visitor");
      });
  }

  function checkIn(id) {
    axios.put(API + "/visitors/" + id + "/checkin", {},
      { headers: { authorization: "Bearer " + token } }
    )
      .then(function(res) {
        // updating just that one visitor in the list
        setVisitors(visitors.map(function(v) {
          if (v._id === id) { return res.data; }
          return v;
        }));
      })
      .catch(function(err) {
        setError("could not check in visitor");
      });
  }

  function checkOut(id) {
    axios.put(API + "/visitors/" + id + "/checkout", {},
      { headers: { authorization: "Bearer " + token } }
    )
      .then(function(res) {
        // updating just that one visitor in the list
        setVisitors(visitors.map(function(v) {
          if (v._id === id) { return res.data; }
          return v;
        }));
      })
      .catch(function(err) {
        setError("could not check out visitor");
      });
  }

  function removeVisitor(id) {
    axios.delete(API + "/visitors/" + id,
      { headers: { authorization: "Bearer " + token } }
    )
      .then(function() {
        // removing visitor from the list
        setVisitors(visitors.filter(function(v) {
          return v._id !== id;
        }));
      })
      .catch(function(err) {
        setError("could not delete visitor");
      });
  }

  function handleLogout() {
    doLogout();
    navigate("/login");
  }

  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <h1>Visitor Pass System</h1>
        <div className="nav-right">
          <span>Welcome, {user && user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dash-body">

        {/* form to register a new visitor */}
        <div className="card">
          <h2>Register New Visitor</h2>
          <div className="form-grid">
            <input placeholder="Visitor Name" value={name}
              onChange={function(e) { setName(e.target.value); }} />
            <input placeholder="Email" value={email}
              onChange={function(e) { setEmail(e.target.value); }} />
            <input placeholder="Phone" value={phone}
              onChange={function(e) { setPhone(e.target.value); }} />
            <input placeholder="Purpose of Visit" value={purpose}
              onChange={function(e) { setPurpose(e.target.value); }} />
            <input placeholder="Host Name" value={hostName}
              onChange={function(e) { setHostName(e.target.value); }} />
            <button className="add-btn" onClick={addVisitor}>Register Visitor</button>
          </div>
          {error && <p className="error">{error}</p>}
        </div>

        {/* list of all visitors */}
        <div className="card">
          <h2>All Visitors</h2>
          {visitors.length === 0 && <p className="empty">No visitors registered yet</p>}
          <div className="visitor-list">
            {visitors.map(function(v) {
              return (
                <div className="visitor-item" key={v._id}>
                  <div className="visitor-info">
                    <h3>{v.name}</h3>
                    <p>{v.purpose} — Host: {v.hostName}</p>
                    <p>{v.email} | {v.phone}</p>
                    <span className={"badge " + v.status}>{v.status}</span>
                  </div>
                  <div className="visitor-actions">
                    {/* show pass button if qr code exists */}
                    {v.qrCode && (
                      <button onClick={function() { setSelectedPass(v); }}>
                        View Pass
                      </button>
                    )}
                    {v.status === "pending" && (
                      <button onClick={function() { checkIn(v._id); }}>
                        Check In
                      </button>
                    )}
                    {v.status === "checkedin" && (
                      <button onClick={function() { checkOut(v._id); }}>
                        Check Out
                      </button>
                    )}
                    <button className="del" onClick={function() { removeVisitor(v._id); }}>
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* popup to show visitor pass and qr code */}
      {selectedPass && (
        <div className="modal-bg" onClick={function() { setSelectedPass(null); }}>
          <div className="modal" onClick={function(e) {
            // stopping click from closing modal when clicking inside
            e.stopPropagation();
          }}>
            <h2>Visitor Pass</h2>
            <p><b>Name:</b> {selectedPass.name}</p>
            <p><b>Purpose:</b> {selectedPass.purpose}</p>
            <p><b>Host:</b> {selectedPass.hostName}</p>
            <p><b>Status:</b> {selectedPass.status}</p>
            <img src={selectedPass.qrCode} alt="qr code" />
            <button onClick={function() { setSelectedPass(null); }}>Close</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;