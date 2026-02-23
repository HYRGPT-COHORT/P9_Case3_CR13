import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProject } from '../services/ProjectService';
import { AuthContext } from '../context/AuthContext';

const CreateProject = () => {
	const { user } = useContext(AuthContext);
	const navigate = useNavigate();
	console.log('CreateProject - user object:', user);
	console.log('CreateProject - user.userId:', user?.userId);
	const [form, setForm] = useState({
		projectName: '',
		startDate: '',
		endDate: ''
	});
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState('');

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		setError('');
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSuccess(false);
		setError('');

		if (form.startDate && form.endDate) {
			const start = new Date(form.startDate);
			const end = new Date(form.endDate);
			if (start > end) {
				setError('End date must be on or after start date.');
				return;
			}
		}

		const formatDate = (value) => {
			if (!value) return '';
			const [year, month, day] = value.split('-');
			return `${day}-${month}-${year}`;
		};

		try {
			await createProject({
				projectId: user.userId,
				projectName: form.projectName,
				projectOwner: user.userId,
				startDate: formatDate(form.startDate),
				endDate: formatDate(form.endDate)
			});
			setSuccess(true);
			setForm({ projectName: '', startDate: '', endDate: '' });			setTimeout(() => {
				navigate('/owner');
			}, 1500);		} catch (err) {
			const backendMessage = err?.response?.data;
			const errorText = typeof backendMessage === 'string'
				? backendMessage
				: backendMessage?.message;
			setError(errorText || 'Failed to create project. Please try again.');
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
				maxWidth: '500px',
				backgroundColor: '#ffffff',
				borderRadius: '8px',
				padding: '35px',
				boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
			}}>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
					<h2 style={{ color: '#333', fontSize: '22px', fontWeight: '600', margin: 0 }}>
						Add Project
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
						Project created successfully!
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
								textAlign: 'center',
								fontFamily: 'inherit'
							}}
						/>
					</div>

					<div style={{ marginBottom: '18px' }}>
						<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
							Project Owner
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

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
						<div>
							<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
								Start Date
							</label>
							<input
								type="date"
								name="startDate"
								value={form.startDate}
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
									textAlign: 'center',
									fontFamily: 'inherit'
								}}
							/>
						</div>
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
						Create Project
					</button>
				</form>
			</div>
		</div>
	);
};

export default CreateProject;
