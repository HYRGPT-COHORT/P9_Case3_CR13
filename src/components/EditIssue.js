import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { updateIssue } from '../services/IssueService';
import { AuthContext } from '../context/AuthContext';

const EditIssue = () => {
	const { issueId } = useParams();
	const navigate = useNavigate();
	const location = useLocation();
	const { user } = useContext(AuthContext);
	const [issue, setIssue] = useState(null);
	const [loading, setLoading] = useState(true);
	const [form, setForm] = useState({
		summary: '',
		description: '',
		status: 'TO_DO',
		lastUpdated: '',
		sprint: ''
	});
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		const fetchIssue = async () => {
			try {
				setLoading(true);
				setError('');

				// Get the issue from navigation state (passed from IssueTable)
				const passedIssue = location.state?.issue;
				
				if (!passedIssue) {
					setError('Issue data not found. Please try again from the issues list.');
					setLoading(false);
					return;
				}

				setIssue(passedIssue);
				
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
					summary: passedIssue.summary || '',
					description: passedIssue.description || '',
					status: passedIssue.status || 'TO_DO',
					lastUpdated: convertDateToInput(passedIssue.lastUpdated),
					sprint: passedIssue.sprint || ''
				});
			} catch (err) {
				console.error('Failed to fetch issue:', err);
				setError('Failed to load issue');
			} finally {
				setLoading(false);
			}
		};

		if (issueId) {
			fetchIssue();
		}
	}, [issueId, location]);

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
				issueId: issue.issueId,
				projectId: issue.projectId,
				assigneeId: issue.assigneeId,
				createdBy: issue.createdBy,
				createdOn: issue.createdOn,
				issueType: issue.issueType,
				priority: issue.priority,
				tags: issue.tags,
				storyPoint: issue.storyPoint,
				// Updated fields
				summary: form.summary,
				description: form.description,
				status: form.status,
				lastUpdated: formatDate(form.lastUpdated),
				sprint: form.sprint
			};

			console.log('Sending update with all fields:', updateData);
			await updateIssue(parseInt(issueId), updateData);
			setSuccess(true);
			
			// Redirect back to owner dashboard after 1.5 seconds
			setTimeout(() => {
				navigate('/owner/my-issues');
			}, 1500);
		} catch (err) {
			const backendMessage = err?.response?.data;
			const errorText = typeof backendMessage === 'string'
				? backendMessage
				: backendMessage?.message;
			setError(errorText || 'Failed to update issue. Please try again.');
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
				<p>Loading issue...</p>
			</div>
		);
	}

	if (error && !issue) {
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
						onClick={() => navigate('/owner/my-issues')}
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
						Back to Issues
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
					Edit Issue #{issueId}
				</h2>

				{success && (
					<div className="alert alert-success" style={{ marginBottom: '20px', borderRadius: '6px' }}>
						Issue updated successfully! Redirecting...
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
								textAlign: 'left',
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
								textAlign: 'left',
								fontFamily: 'inherit',
								resize: 'vertical'
							}}
						/>
					</div>

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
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
								<option value="OPEN">OPEN</option>
								<option value="IN_PROGRESS">IN_PROGRESS</option>
								<option value="RESOLVED">RESOLVED</option>
								<option value="CLOSED">CLOSED</option>
							</select>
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
									fontFamily: 'inherit'
								}}
							/>
						</div>
					</div>

					<div style={{ marginBottom: '25px' }}>
						<label style={{ display: 'block', marginBottom: '7px', color: '#555', fontWeight: '500', fontSize: '14px' }}>
							Sprint
						</label>
						<input
							type="text"
							name="sprint"
							value={form.sprint}
							onChange={handleChange}
							placeholder="Enter sprint name"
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

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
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
							Update Issue
						</button>
						<button
							type="button"
							onClick={() => navigate('/owner/my-issues')}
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
						<strong>Note:</strong> You can only edit issues with status OPEN or IN_PROGRESS. Only the following fields are editable: Summary, Description, Status, Last Updated, and Sprint.
					</p>
				</div>
			</div>
		</div>
	);
};

export default EditIssue;
