import axios from 'axios';
 
export const ISSUE_API_URL = "http://localhost:8089/api/issues"
 
export const getAllIssues = async () => {
    try {
        const response = await axios.get(ISSUE_API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching issues: ', error);
        throw error;
    }
}

export const createIssue = async (issue) => {
    try {
        const response = await axios.post(ISSUE_API_URL, issue, {
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    } catch (error) {
        const message = error?.response?.data || error?.message;
        console.error('Error creating issue: ', message);
        throw error;
    }
}

export const updateIssue = async (issueId, issue) => {
    try {
        const response = await axios.put(`${ISSUE_API_URL}/${issueId}`, issue, {
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    } catch (error) {
        const message = error?.response?.data || error?.message;
        console.error('Error updating issue: ', message);
        throw error;
    }
}

export const getIssuesByCreator = async (createdBy) => {
    try {
        const response = await axios.get(`${ISSUE_API_URL}/owner/${createdBy}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching issues by creator: ', error);
        throw error;
    }
}