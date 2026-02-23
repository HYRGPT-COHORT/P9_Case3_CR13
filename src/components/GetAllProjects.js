import { useEffect, useState } from "react";
import { getAllProjects } from "../services/ProjectService";
import { Link } from "react-router-dom";


function ViewAllProject() {
    const isOwner = true;
    const [projects, setProjects] = useState([]);
    const containerStyle = {
        background: 'linear-gradient(135deg, rgba(226,232,240,0.6), rgba(241,245,249,0.8))',
        borderRadius: '18px',
        padding: '28px',
        boxShadow: '0 18px 40px rgba(15, 23, 42, 0.12)'
    };
    const titleStyle = {
        fontWeight: 700,
        letterSpacing: '0.4px',
        color: '#0f172a'
    };
    const tableStyle = {
        width: '100%',
        borderCollapse: 'separate',
        borderSpacing: '0 10px'
    };
    const headerStyle = {
        background: 'linear-gradient(90deg, #4f46e5, #3b82f6, #22d3ee)',
        color: '#f8fafc'
    };
    const rowStyle = {
        background: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)'
    };
    const cellStyle = {
        border: 'none',
        padding: '12px 16px'
    };
useEffect(
() => {
    const fetchProjects = async () => {
        try{
            const projectsData = await getAllProjects();
            setProjects(projectsData);
           }
        catch(error){
            console.error("Error while fetching projects", error);
        }
    }
    fetchProjects();
},[]
)
    return (
        <div className="container mt-5">
            <div style={containerStyle}>
                <h2 className="mb-4 text-center" style={titleStyle}>All Projects</h2>
            {isOwner ? (
                <table className="table align-middle text-center" style={tableStyle}>
                    <thead style={headerStyle}>
                        <tr>
                            <th style={{ width: '120px' }}>Project Id</th>
                            <th style={{ width: '180px' }}>Project Name</th>
                            <th style={{ width: '120px' }}>Start Date</th>
                            <th style={{ width: '120px' }}>End Date</th>
                            <th style={{width:'120px'}}>Project Owner</th>
                            <th style={{ width: '180px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            projects.map(
                                project => (
                                    <tr key={project.projectId} style={rowStyle}>
                                        <td style={{ ...cellStyle, fontWeight: 700, color: '#1e293b' }}>{project.projectId}</td>
                                        <td style={{ ...cellStyle, fontWeight: 600 }}>{project.projectName}</td>
                                        <td style={cellStyle}>{project.startDate}</td>
                                        <td style={cellStyle}>{project.endDate}</td>
                                        <td style={{ ...cellStyle, fontWeight: 600 }}>{project.projectOwner}</td>
                                        <td style={cellStyle}>
                                            <Link className='btn btn-primary' to={`/place-order/${project.projectId}`}>Update</Link>
                                        </td>
                                    </tr>
                                    
                                )
                            )
                        }
                    </tbody>
                </table>
            ) : (
                <div className="row">
                    {
                        projects.map(
                                project => (
                                    <div className="col-12 mb-3" key={project.projectId}>
                                        <div style={rowStyle}>
                                            <div className="row" style={{ margin: 0 }}>
                                                <div className="col" style={{ ...cellStyle, fontWeight: 700 }}>{project.projectId}</div>
                                                <div className="col" style={{ ...cellStyle, fontWeight: 600 }}>{project.projectName}</div>
                                                <div className="col" style={cellStyle}>{project.startDate}</div>
                                                <div className="col" style={cellStyle}>{project.endDate}</div>
                                                <div className="col" style={{ ...cellStyle, fontWeight: 600 }}>{project.projectOwner}</div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                )
                            )
                    }
                </div>
            )}
            </div>
        </div>
    )
}

export default ViewAllProject;