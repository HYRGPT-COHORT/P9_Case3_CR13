import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIssue } from '../services/IssueService';
import { getProjectsByOwnerId } from '../services/ProjectService';
import { getAllAssignees } from '../services/UserService';
import { AuthContext } from '../context/AuthContext';

const CreateIssue = () => {
	const { user } = useContext(AuthContext);
	const navigate = useNavigate();
	const [projects, setProjects] = useState([]);
	const [assignees, setAssignees] = useState([]);
	const [form, setForm] = useState({
		assigneeId: '',
		createdOn: '',
		lastUpdated: '',
		projectId: '',
		description: '',
		summary: '',
		priority: 'MEDIUM',
		status: 'TO_DO',
		issueType: 'BUG',
		sprint: '',
		storyPoint: '',
		tags: ''
	});
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		const fetchData = async () => {
			try {
				if (user && user.userId) {
					const projectsData = await getProjectsByOwnerId(user.userId);
					setProjects(Array.isArray(projectsData) ? projectsData : []);
				}
				const assigneesData = await getAllAssignees();
				setAssignees(Array.isArray(assigneesData) ? assigneesData : []);
			} catch (err) {
				console.error('Failed to fetch data:', err);
			}
		};
		fetchData();
	}, [user]);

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
			await createIssue({
				assigneeId: parseInt(form.assigneeId),
				createdOn: formatDate(form.createdOn),
				lastUpdated: formatDate(form.lastUpdated),
				projectId: parseInt(form.projectId),
				description: form.description,
				summary: form.summary,
				priority: form.priority,
				status: form.status,
				issueType: form.issueType,
				createdBy: user.userId,
				sprint: form.sprint,
				storyPoint: parseInt(form.storyPoint),
				tags: form.tags
			});
			setSuccess(true);
			setForm({
				assigneeId: '',
				createdOn: '',
				lastUpdated: '',
				projectId: '',
				description: '',
				summary: '',
				priority: 'MEDIUM',
				status: 'To-Do',
				issueType: 'BUG',
				sprint: '',
				storyPoint: '',
				tags: ''
			});
			setTimeout(() => {
				navigate('/owner');
			}, 1500);
		} catch (err) {
			const backendMessage = err?.response?.data;
			const errorText = typeof backendMessage === 'string'
				? backendMessage
				: backendMessage?.message;
			setError(errorText || 'Failed to create issue. Please try again.');
		}
	};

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
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
					<h2 style={{ color: '#333', fontSize: '22px', fontWeight: '600', margin: 0 }}>
						Add Issue
					</h2>
					<button
						type="button"
						onClick={() => navigate('/owner')}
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
						Back
					</button>
				</div>

				{success && (
					<div className="alert alert-success" style={{ marginBottom: '20px', borderRadius: '6px' }}>
						Issue created successfully!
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
							Summary
						</label>
						<input
							type="text"
							name="summary"
							value={form.summary}
							onChange={handleChange}
							placeholder="Enter issue summary"
							required
							style={{
								width: '100%',
								padding: '10px 12px',
								border: '1px solid #ddd',
								borderRadius: '5px',
								fontSize: '14px',
								boxSizing: 'border-box',
								textAlign: 'center',
								fontFamily: 'inherit'
							}}
						/>
					</div>

					<div style={{ marginBottom: '18px' }}>
						<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
							Description
						</label>
						<textarea
							name="description"
							value={form.description}
							onChange={handleChange}
							placeholder="Enter issue description"
							required
							rows="3"
							style={{
								width: '100%',
								padding: '10px 12px',
								border: '1px solid #ddd',
								borderRadius: '5px',
								fontSize: '14px',
								boxSizing: 'border-box',
								textAlign: 'center',
								fontFamily: 'inherit',
								resize: 'vertical'
							}}
						/>
					</div>

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Project
							</label>
							<select
								name="projectId"
								value={form.projectId}
								onChange={handleChange}
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							>
								<option value="">Select Project</option>
								{projects.map((project) => (
									<option key={project.projectId} value={project.projectId}>
										{project.projectName} (ID: {project.projectId})
									</option>
								))}
							</select>
						</div>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Assignee
							</label>
							<select
								name="assigneeId"
								value={form.assigneeId}
								onChange={handleChange}
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							>
								<option value="">Select Assignee</option>
								{assignees.map((assignee) => (
									<option key={assignee.userId} value={assignee.userId}>
										{assignee.name} (ID: {assignee.userId})
									</option>
								))}
							</select>
						</div>
					</div>

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '18px' }}>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Issue Type
							</label>
							<select
								name="issueType"
								value={form.issueType}
								onChange={handleChange}
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							>
								<option value="BUG">BUG</option>
								<option value="TASK">TASK</option>
								<option value="STORY">STORY</option>
							</select>
						</div>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Priority
							</label>
							<select
								name="priority"
								value={form.priority}
								onChange={handleChange}
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							>
								<option value="LOW">LOW</option>
								<option value="MEDIUM">MEDIUM</option>
								<option value="HIGH">HIGH</option>
							</select>
						</div>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Status
							</label>
							<select
								name="status"
								value={form.status}
								onChange={handleChange}
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							>
								<option value="TO_DO">To_Do</option>
								<option value="DEVELOPMENT">Development</option>
								<option value="TESTING">Testing</option>
								<option value="COMPLETED">Completed</option>
							</select>
						</div>
					</div>

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Created On
							</label>
							<input
								type="date"
								name="createdOn"
								value={form.createdOn}
								onChange={handleChange}
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							/>
						</div>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Last Updated
							</label>
							<input
								type="date"
								name="lastUpdated"
								value={form.lastUpdated}
								onChange={handleChange}
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							/>
						</div>
					</div>

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Sprint
							</label>
							<input
								type="text"
								name="sprint"
								value={form.sprint}
								onChange={handleChange}
								placeholder="Enter sprint name"
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							/>
						</div>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Story Points
							</label>
							<input
								type="number"
								name="storyPoint"
								value={form.storyPoint}
								onChange={handleChange}
								placeholder="Enter story points"
								required
								style={{
									width: '100%',
									padding: '10px 12px',
									border: '1px solid #ddd',
									borderRadius: '5px',
									fontSize: '14px',
									boxSizing: 'border-box',
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							/>
						</div>
					</div>

					<div style={{ marginBottom: '18px' }}>
						<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
							Tags
						</label>
						<input
							type="text"
							name="tags"
							value={form.tags}
							onChange={handleChange}
							placeholder="Enter tags (comma separated)"
							required
							style={{
								width: '100%',
								padding: '10px 12px',
								border: '1px solid #ddd',
								borderRadius: '5px',
								fontSize: '14px',
								boxSizing: 'border-box',
								textAlign: 'center',
								fontFamily: 'inherit'
							}}
						/>
					</div>

					<div style={{ marginBottom: '18px' }}>
						<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
							Created By
						</label>
						<input
							type="text"
							value={user.userId || ''}
							disabled
							style={{
								width: '100%',
								padding: '10px 12px',
								border: '1px solid #ddd',
								borderRadius: '5px',
								fontSize: '14px',
								boxSizing: 'border-box',
								textAlign: 'center',
								fontFamily: 'inherit',
								backgroundColor: '#f5f5f5',
								color: '#666',
								cursor: 'not-allowed'
							}}
						/>
					</div>

					<button
						type="submit"
						style={{
							width: '100%',
							padding: '10px',
							backgroundColor: '#007bff',
							color: 'white',
							border: 'none',
							borderRadius: '5px',
							fontSize: '15px',
							fontWeight: '500',
							cursor: 'pointer',
							transition: 'background-color 0.2s'
						}}
						onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
						onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
					>
						Create Issue
					</button>
				</form>
			</div>
		</div>
	);
};

export default CreateIssue;
