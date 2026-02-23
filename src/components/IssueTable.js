import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllAssignees } from '../services/UserService';

const IssueTable = ({ issues, status }) => {
  const navigate = useNavigate();
  const [assigneeMap, setAssigneeMap] = useState({});

  useEffect(() => {
    const fetchAssignees = async () => {
      try {
        const assignees = await getAllAssignees();
        const map = {};
        assignees.forEach(assignee => {
          map[assignee.userId] = assignee.name;
        });
        setAssigneeMap(map);
      } catch (error) {
        console.error('Error fetching assignees:', error);
      }
    };
    fetchAssignees();
  }, []);

  const canEdit = (issueStatus) => {
    return issueStatus === 'TO_DO' || issueStatus === 'DEVELOPMENT';
  };

  const handleEdit = (issue) => {
    navigate(`/owner/edit-issue/${issue.issueId}`, { state: { issue } });
  };

  return (
    <div style={{ marginBottom: '24px' }}>
      <h3 style={{ marginBottom: '12px' }}>{status}</h3>
      {issues.length === 0 ? (
        <p style={{ color: '#666' }}>No issues in this status.</p>
      ) : (
        <div className="issue-cards">
          {issues.map(issue => (
            <div key={issue.issueId} className="issue-card">
              <div className="issue-card-title">
                <span>Issue #{issue.issueId}</span>
                <span>Project #{issue.projectId}</span>
              </div>
              <div className="issue-card-meta">Assignee: {assigneeMap[issue.assigneeId] || 'Unknown'}</div>
              <div className="issue-card-row">Description: {issue.description}</div>
              <div className="issue-card-row">Type: {issue.issueType}</div>
              <div className="issue-card-row">Priority: {issue.priority}</div>
              <div className="issue-card-row">Created On: {issue.createdOn}</div>
              <div className="issue-card-row">Last Updated: {issue.lastUpdated}</div>
              <div className="issue-card-actions">
                {canEdit(issue.status) ? (
                  <button
                    onClick={() => handleEdit(issue)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#007bff',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: '600',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#007bff'}
                  >
                    Edit
                  </button>
                ) : (
                  <span style={{ color: '#999', fontSize: '12px' }}>-</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default IssueTable;