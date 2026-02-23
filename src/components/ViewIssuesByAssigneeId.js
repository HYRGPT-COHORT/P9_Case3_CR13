import React, { useState, useEffect, useContext } from 'react';
import { getIssuesByUserId } from '../services/UserService';
import { AuthContext } from '../context/AuthContext';

const ViewIssuesByAssigneeId = () => {
	const { user } = useContext(AuthContext);
	const [issues, setIssues] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		fetchIssues();
	}, [user]);

	const fetchIssues = async () => {
		try {
			setLoading(true);
			setError(null);
			if (user && user.userId) {
				const data = await getIssuesByUserId(user.userId);
				setIssues(Array.isArray(data) ? data : []);
			} else {
				setError('User ID not found');
			}
		} catch (err) {
			console.error('Failed to fetch issues:', err);
			setError('Failed to load issues');
			setIssues([]);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return <div className="container mt-5"><p>Loading issues...</p></div>;
	}

	if (error) {
		return <div className="container mt-5"><p style={{ color: 'red' }}>{error}</p></div>;
	}

	return (
		<div className="container mt-5">
			<h2 style={{ marginBottom: '20px', fontWeight: '600', color: '#333' }}>My Assigned Issues</h2>
			{issues.length === 0 ? (
				<p>No issues assigned to you.</p>
			) : (
				<div className="issue-cards">
					{issues.map((issue) => (
						<div key={issue.issueId} className="issue-card">
							<div className="issue-card-title">
								<span>Issue #{issue.issueId}</span>
								<span>Project #{issue.projectId}</span>
							</div>
							<div className="issue-card-row">Summary: {issue.summary}</div>
							<div className="issue-card-row">Description: {issue.description}</div>
							<div className="issue-card-row">Type: {issue.issueType}</div>
							<div className="issue-card-row">Status: {issue.status}</div>
							<div className="issue-card-row">Priority: {issue.priority}</div>
							<div className="issue-card-row">Created By: {issue.createdBy}</div>
							<div className="issue-card-row">Created On: {issue.createdOn}</div>
							<div className="issue-card-row">Last Updated: {issue.lastUpdated}</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default ViewIssuesByAssigneeId;
