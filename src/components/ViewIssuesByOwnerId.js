import React, { useState, useEffect, useContext, useMemo } from 'react';
import { getIssuesByCreator } from '../services/IssueService';
import { AuthContext } from '../context/AuthContext';
import IssueTable from './IssueTable';

const ViewIssuesByOwnerId = () => {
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
				const data = await getIssuesByCreator(user.userId);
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

	const issuesByStatus = useMemo(() => {
		return {
			'TO_DO': issues.filter((issue) => issue.status === 'TO_DO'),
			'DEVELOPMENT': issues.filter((issue) => issue.status === 'DEVELOPMENT'),
			'TESTING': issues.filter((issue) => issue.status === 'TESTING'),
			'COMPLETED': issues.filter((issue) => issue.status === 'COMPLETED'),
		};
	}, [issues]);

	if (loading) {
		return <div className="container mt-5"><p>Loading issues...</p></div>;
	}

	if (error) {
		return <div className="container mt-5"><p style={{ color: 'red' }}>{error}</p></div>;
	}

	return (
		<div className="container mt-5">
			<h2 style={{ marginBottom: '20px', fontWeight: '600', color: '#333' }}>My Created Issues</h2>
			{issues.length === 0 ? (
				<p>No issues created yet.</p>
			) : (
				<>
					<IssueTable issues={issuesByStatus['TO_DO']} status="To-Do" />
					<IssueTable issues={issuesByStatus['DEVELOPMENT']} status="Development" />
					<IssueTable issues={issuesByStatus['TESTING']} status="Testing" />
					<IssueTable issues={issuesByStatus['COMPLETED']} status="Completed" />
				</>
			)}
		</div>
	);
};

export default ViewIssuesByOwnerId;
