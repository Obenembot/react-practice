import {useState} from "react";

const AdminPanel = (name) => {

    const [adminForm, setAdminForm] = useState({firstName: "", lastName: "", email: "", password: ""});


    const handleChanges = (e) => {
        const {name, value} = e.target;
        setAdminForm({...adminForm, [name]: value});
    }
    const submit = () => {

        console.log('Form submitted:', adminForm);
    }
    return <div>Welcome, {name}! Admin General Duties.

        <div>Admin Dashboard.</div>
        <span>
            <ul>
                <li>Create Account</li>
                <li>Manage Users</li>
                <li>Manage Payroll</li>
                <li>Logout</li>
            </ul>

            <div>
                <form>
                    <label>
                    <input type="text" placeholder={"First Name"}
                           name="firstName"
                           onChange={handleChanges}/>
                    </label>
                    <label>
                    <input placeholder={"Last Name"} name="lastName"
                           onChange={handleChanges}/>
                    </label>

                    <label>

                        <input placeholder={"Email"} name="email"
                               onChange={handleChanges}/>
                    </label>
                </form>
               <button onClick={() => submit()}>Submit</button>

            </div>

        </span>
    </div>;
};


const UserPanel = (name) => {
    return <div>Welcome, {name}!
        <div>User Dashboard.</div>
        <span>
            <ul>
                <li>Create Account</li>
                <li>Logout</li>
            </ul>
        </span>

    </div>;
};


export const UserDashboard = ({name, isAdmin}) => {

    console.log('isAdmin:', isAdmin);
    return (
        <div>
            {isAdmin ? AdminPanel(name) : UserPanel(name)}
        </div>
    );
}
