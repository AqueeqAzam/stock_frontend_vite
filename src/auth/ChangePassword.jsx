import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../services/api";
import { toast } from "react-toastify";
import "../auth/authStyle/changePassword.css";

const ChangePassword = () => {
  const [showForm, setShowForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await changePassword(passwordData);
      toast.success("Password changed successfully!");
      setPasswordData({
        old_password: "",
        new_password: "",
        confirm_password: "",
      });
      setShowForm(false);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("access_token");
        navigate("/login", { replace: true });
      } else {
        const errorMsg =
          error.response?.data?.non_field_errors?.[0] ||
          error.response?.data?.detail ||
          "Failed to change password.";
        setError(errorMsg);
        toast.error(errorMsg);
        console.error("Password change error:", error.response || error);
      }
    }
  };

  return (
    <div className="password-card">
      <h1>Account Settings</h1>

      {!showForm && (
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          Change Password
        </button>
      )}

      {showForm && (
        <div className="card">
          {error && <div className="alert">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Old Password</label>
              <input
                type="password"
                name="old_password"
                value={passwordData.old_password}
                onChange={handleChange}
                placeholder="Old Password"
                required
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                name="new_password"
                value={passwordData.new_password}
                onChange={handleChange}
                placeholder="New Password"
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirm_password"
                value={passwordData.confirm_password}
                onChange={handleChange}
                placeholder="Confirm Password"
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              Submit
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setShowForm(false);
                setError(null);
                setPasswordData({
                  old_password: "",
                  new_password: "",
                  confirm_password: "",
                });
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChangePassword;
