import { useState } from "react";

function CreateCase() {

    const [empNo, setEmpNo] = useState("");
    const [authority, setAuthority] = useState("");
    const [description, setDescription] = useState("");

    return (
        <div>

            <h2>Create D&AR Case</h2>

            <input
                type="text"
                placeholder="Employee No"
                value={empNo}
                onChange={(e)=>setEmpNo(e.target.value)}
            />

            <br /><br />

            <input
                type="text"
                placeholder="Disciplinary Authority"
                value={authority}
                onChange={(e)=>setAuthority(e.target.value)}
            />

            <br /><br />

            <textarea
                placeholder="Brief Description"
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
            />

        </div>
    );
}

export default CreateCase;