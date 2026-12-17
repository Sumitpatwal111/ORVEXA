import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { asList, request } from "./api";

const AdminUsers = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    request("/api/auth/getUsers", user.token).then((data) => {
      if (active) setUsers(asList(data, "users"));
    }).catch((loadError) => {
      if (active) setError(loadError.message || "Unable to load users.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [user.token]);

  return (
    <section>
      <div className="admin-title"><span>CUSTOMER DIRECTORY</span><h2>Users</h2></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {loading ? <p className="admin-empty">Loading users…</p> : users.length ? (
        <div className="admin-table-scroll">
          <table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Verified</th></tr></thead>
            <tbody>{users.map((account) => (
              <tr key={account._id}><td>{account.name}</td><td>{account.email}</td><td>{account.role}</td><td>{account.verified ? "Yes" : "No"}</td></tr>
            ))}</tbody>
          </table>
        </div>
      ) : <p className="admin-empty">No user accounts found.</p>}
    </section>
  );
};

export default AdminUsers;
