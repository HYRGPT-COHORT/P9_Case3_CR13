import { useEffect, useState, useContext } from "react";
import { getProjectsByOwnerId } from "../services/ProjectService";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function ViewProjectsByOwnerId() {
	const { user } = useContext(AuthContext);
	const navigate = useNavigate();
	const [projects, setProjects] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	const containerStyle = {
		background: '#ffffff',
		borderRadius: '8px',
		padding: '30px',
		boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
		border: '1px solid #e0e0e0'
	};

	const titleStyle = {
		fontWeight: 700,
		letterSpacing: '0.5px',
		color: '#333',
		fontSize: '26px',
		marginBottom: '25px'
	};

	const tableStyle = {
		width: '100%',
		borderCollapse: 'collapse'
	};

	const headerStyle = {
		background: '#f8f9fa',
		color: '#333',
		fontWeight: '600',
		borderBottom: '2px solid #dee2e6'
	};

	const rowStyle = {
		borderBottom: '1px solid #dee2e6',
		transition: 'background-color 0.2s ease'
	};

	const cellStyle = {
		border: 'none',
		padding: '14px 16px',
		color: '#555',
		fontSize: '14px'
	};

	useEffect(() => {
		const fetchProjects = async () => {
			try {
				setLoading(true);
				setError('');
				if (user && user.userId) {
					const projectsData = await getProjectsByOwnerId(user.userId);
					setProjects(projectsData);
				} else {
					setError('User ID not found');
				}
			} catch (err) {
				console.error("Error while fetching projects", err);
				setError('Failed to load projects');
			} finally {
				setLoading(false);
			}
		};
		fetchProjects();
	}, [user]);

	const handleEdit = (project) => {
		navigate(`/owner/edit-project/${project.projectId}`, { state: { project } });
	};

	return (
		<div className="container mt-5" style={{ marginBottom: '40px' }}>
			<div style={containerStyle}>
				<h2 className="text-center" style={titleStyle}>My Projects</h2>

				{loading && <p className="text-center" style={{ color: '#666', fontSize: '15px' }}>Loading projects...</p>}

				{error && (
					<div className="alert alert-danger" style={{ 
						borderRadius: '6px',
						marginBottom: '20px'
					}}>
						{error}
					</div>
				)}

				{!loading && projects.length === 0 && (
					<p className="text-center" style={{ color: '#999', fontSize: '15px' }}>No projects created yet</p>
				)}

				{!loading && projects.length > 0 && (
					<div style={{ overflowX: 'auto' }}>
						<table style={tableStyle}>
							<thead style={headerStyle}>
								<tr>
									<th style={{ ...cellStyle, padding: '16px', fontWeight: '600' }}>Project ID</th>
									<th style={{ ...cellStyle, padding: '16px', fontWeight: '600' }}>Project Name</th>
									<th style={{ ...cellStyle, padding: '16px', fontWeight: '600' }}>Start Date</th>
									<th style={{ ...cellStyle, padding: '16px', fontWeight: '600' }}>End Date</th>
									<th style={{ ...cellStyle, padding: '16px', fontWeight: '600' }}>Actions</th>
								</tr>
							</thead>
							<tbody>
								{projects.map((project) => (
									<tr key={project.projectId} style={rowStyle}
										onMouseEnter={(e) => {
											e.currentTarget.style.backgroundColor = '#f8f9fa';
										}}
										onMouseLeave={(e) => {
											e.currentTarget.style.backgroundColor = 'transparent';
										}}
									>
										<td style={{ ...cellStyle, fontWeight: '600', color: '#333', textAlign: 'center' }}>{project.projectId}</td>
										<td style={{ ...cellStyle, fontWeight: '500', color: '#333', textAlign: 'center' }}>{project.projectName}</td>
										<td style={{ ...cellStyle, color: '#666', textAlign: 'center' }}>{project.startDate}</td>
										<td style={{ ...cellStyle, color: '#666', textAlign: 'center' }}>{project.endDate}</td>
										<td style={{ ...cellStyle, textAlign: 'center' }}>
											<button 
												onClick={() => handleEdit(project)}
												style={{
													padding: '8px 18px',
													fontSize: '13px',
													fontWeight: '600',
													backgroundColor: '#007bff',
													color: '#fff',
													border: 'none',
													borderRadius: '5px',
													cursor: 'pointer',
													transition: 'all 0.2s ease'
												}}
												onMouseEnter={(e) => {
													e.target.style.backgroundColor = '#0056b3';
													e.target.style.boxShadow = '0 2px 6px rgba(0, 123, 255, 0.3)';
												}}
												onMouseLeave={(e) => {
													e.target.style.backgroundColor = '#007bff';
													e.target.style.boxShadow = 'none';
												}}
											>
												Edit
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>
	);
}

export default ViewProjectsByOwnerId;
