import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:5000/employees")
            .then((res) => {
                setEmployees(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }, []);

    return (
        <div>
            <h1>Employee List</h1>

            <table border="1">
                <thead>
                    <tr>
                        <th>Employee No</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Basic Pay</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.emp_no}</td>
                            <td>{emp.employee_name}</td>
                            <td>{emp.designation}</td>
                            <td>{emp.basic_pay}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default EmployeeList;