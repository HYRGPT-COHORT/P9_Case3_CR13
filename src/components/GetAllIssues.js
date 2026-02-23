import React, { useState, useEffect } from 'react';
import { getAllIssues } from '../services/IssueService';

const GetAllIssues = () => {
	const [issues, setIssues] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		fetchIssues();
	}, []);

	const fetchIssues = async () => {
		try {
			setLoading(true);
			const data = await getAllIssues();
			setIssues(Array.isArray(data) ? data : []);
			setError(null);
		} catch (err) {
			console.error('Failed to fetch issues:', err);
			setError('Failed to load issues');
			setIssues([]);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return <div><p>Loading issues...</p></div>;
	}

	if (error) {
		return <div><p style={{ color: 'red' }}>{error}</p></div>;
	}

	return (
		<div>
			<h2>Issues</h2>
			{issues.length === 0 ? (
				<p>No issues found.</p>
			) : (
				<div className="issue-cards" style={{ marginTop: '20px' }}>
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

export default GetAllIssues;
