import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { updateProject } from '../services/ProjectService';
import { AuthContext } from '../context/AuthContext';

const EditProject = () => {
	const { projectId } = useParams();
	const navigate = useNavigate();
	const location = useLocation();
	const { user } = useContext(AuthContext);
	const [project, setProject] = useState(null);
	const [loading, setLoading] = useState(true);
	const [form, setForm] = useState({
		projectName: '',
		endDate: ''
	});
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		const fetchProject = async () => {
			try {
				setLoading(true);
				setError('');

				// Get the project from navigation state (passed from ViewProjectsByOwnerId)
				const passedProject = location.state?.project;
				
				if (!passedProject) {
					setError('Project data not found. Please try again from the projects list.');
					setLoading(false);
					return;
				}

				setProject(passedProject);
				
				// Convert date format from DD-MM-YYYY to YYYY-MM-DD for input field
				const convertDateToInput = (dateStr) => {
					if (!dateStr) return '';
					const parts = dateStr.split('-');
					if (parts.length === 3) {
						return `${parts[2]}-${parts[1]}-${parts[0]}`;
					}
					return '';
				};

				setForm({
					projectName: passedProject.projectName || '',
					endDate: convertDateToInput(passedProject.endDate)
				});
			} catch (err) {
				console.error('Failed to fetch project:', err);
				setError('Failed to load project');
			} finally {
				setLoading(false);
			}
		};

		if (projectId) {
			fetchProject();
		}
	}, [projectId, location]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		setError('');
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSuccess(false);
		setError('');

		const formatDate = (value) => {
			if (!value) return '';
			const [year, month, day] = value.split('-');
			return `${day}-${month}-${year}`;
		};

		try {
			// Send all the original fields along with the edited fields
			const updateData = {
				projectId: project.projectId,
				projectOwner: project.projectOwner,
				startDate: project.startDate,
				// Updated fields
				projectName: form.projectName,
				endDate: formatDate(form.endDate)
			};

			console.log('Sending project update with all fields:', updateData);
			await updateProject(parseInt(projectId), updateData);
			setSuccess(true);
			
			// Redirect back to projects list after 1.5 seconds
			setTimeout(() => {
				navigate('/owner/my-projects');
			}, 1500);
		} catch (err) {
			const backendMessage = err?.response?.data;
			const errorText = typeof backendMessage === 'string'
				? backendMessage
				: backendMessage?.message;
			setError(errorText || 'Failed to update project. Please try again.');
		}
	};

	if (loading) {
		return (
			<div style={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				minHeight: '100vh',
				padding: '20px'
			}}>
				<p>Loading project...</p>
			</div>
		);
	}

	if (error && !project) {
		return (
			<div style={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				minHeight: '100vh',
				padding: '20px'
			}}>
				<div style={{
					width: '100%',
					maxWidth: '700px',
					backgroundColor: '#ffffff',
					borderRadius: '8px',
					padding: '35px',
					boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
				}}>
					<p style={{ color: 'red' }}>{error}</p>
					<button
						onClick={() => navigate('/owner/my-projects')}
						style={{
							marginTop: '20px',
							padding: '10px 20px',
							backgroundColor: '#6c757d',
							color: '#fff',
							border: 'none',
							borderRadius: '5px',
							cursor: 'pointer',
							fontSize: '14px',
							fontWeight: '600'
						}}
					>
						Back to Projects
					</button>
				</div>
			</div>
		);
	}

	return (
		<div style={{
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			minHeight: '100vh',
			padding: '20px',
			backgroundColor: '#f5f7fa'
		}}>
			<div style={{
				width: '100%',
				maxWidth: '700px',
				backgroundColor: '#ffffff',
				borderRadius: '8px',
				padding: '35px',
				boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
			}}>
				<h2 style={{ textAlign: 'center', marginBottom: '28px', color: '#333', fontSize: '22px', fontWeight: '600' }}>
					Edit Project: {project?.projectName}
				</h2>

				{success && (
					<div className="alert alert-success" style={{ marginBottom: '20px', borderRadius: '6px' }}>
						Project updated successfully! Redirecting...
					</div>
				)}
				{error && (
					<div className="alert alert-danger" style={{ marginBottom: '20px', borderRadius: '6px' }}>
						{error}
					</div>
				)}

				<form onSubmit={handleSubmit}>
					<div style={{ marginBottom: '18px' }}>
						<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
							Project Name
						</label>
						<input
							type="text"
							name="projectName"
							value={form.projectName}
							onChange={handleChange}
							placeholder="Enter project name"
							required
							style={{
								width: '100%',
								padding: '10px 12px',
								border: '1px solid #ddd',
								borderRadius: '5px',
								fontSize: '14px',
								boxSizing: 'border-box',
								textAlign: 'left',
								fontFamily: 'inherit'
							}}
						/>
					</div>

					<div style={{ marginBottom: '18px' }}>
						<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
							End Date
						</label>
						<input
							type="date"
							name="endDate"
							value={form.endDate}
							onChange={handleChange}
							required
							style={{
								width: '100%',
								padding: '10px 12px',
								border: '1px solid #ddd',
								borderRadius: '5px',
								fontSize: '14px',
								boxSizing: 'border-box',
								fontFamily: 'inherit'
							}}
						/>
					</div>

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '25px' }}>
						<button
							type="submit"
							style={{
								padding: '12px',
								backgroundColor: '#28a745',
								color: '#fff',
								border: 'none',
								borderRadius: '5px',
								fontSize: '14px',
								fontWeight: '600',
								cursor: 'pointer',
								transition: 'background 0.2s'
							}}
							onMouseEnter={(e) => e.target.style.backgroundColor = '#218838'}
							onMouseLeave={(e) => e.target.style.backgroundColor = '#28a745'}
						>
							Update Project
						</button>
						<button
							type="button"
							onClick={() => navigate('/owner/my-projects')}
							style={{
								padding: '12px',
								backgroundColor: '#6c757d',
								color: '#fff',
								border: 'none',
								borderRadius: '5px',
								fontSize: '14px',
								fontWeight: '600',
								cursor: 'pointer',
								transition: 'background 0.2s'
							}}
							onMouseEnter={(e) => e.target.style.backgroundColor = '#5a6268'}
							onMouseLeave={(e) => e.target.style.backgroundColor = '#6c757d'}
						>
							Cancel
						</button>
					</div>
				</form>

				<div style={{
					marginTop: '20px',
					padding: '15px',
					backgroundColor: '#f8f9fa',
					borderRadius: '5px',
					border: '1px solid #e9ecef'
				}}>
					<p style={{ color: '#666', fontSize: '13px', margin: 0 }}>
						<strong>Note:</strong> You can only edit Project Name and End Date. Other fields are preserved from your project.
					</p>
				</div>
			</div>
		</div>
	);
};

export default EditProject;
