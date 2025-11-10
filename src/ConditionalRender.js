const AdminPanel = (name) => {
    return <div>Welcome, {name}! Admin General Duties.

        <div>Admin Dashboard.</div>
        <span>
            <ol>
                <li>Create Account</li>
                <li>Manage Users</li>
                <li>Manage Payroll</li>
                <li>Logout</li>
            </ol>
        </span>
    </div>;
};

 const UserPanel = (name) => {
    return <div>Welcome, {name}!,
        <div>User Dashboard.</div>
        <span>
            <ol>
                <li>Create Account</li>
                <li>Logout</li>
            </ol>
        </span>

    </div>;
};


export const UserDashboard = ({ name, isAdmin }) => {

    console.log('isAdmin:', isAdmin);
    return (
        <div>
            {isAdmin ? AdminPanel(name) : UserPanel(name)}
        </div>
    );
}
