import axios from 'axios';
export const PROJECT_API_URL = "http://localhost:8087/api/projects"
 
export const getAllProjects = async () => {
    try {
        const response = await axios.get(PROJECT_API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching projects: ', error);
        throw error;
    }
}

export const createProject = async (project) => {
    try {
        const response = await axios.post(PROJECT_API_URL, project, {
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    } catch (error) {
        const message = error?.response?.data || error?.message;
        console.error('Error creating project: ', message);
        throw error;
    }
}

export const updateProject = async (projectId, project) => {
    try {
        const response = await axios.put(`${PROJECT_API_URL}/${projectId}`, project, {
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    } catch (error) {
        const message = error?.response?.data || error?.message;
        console.error('Error updating project: ', message);
        throw error;
    }
}

export const getProjectsByOwnerId = async (ownerId) => {
    try {
        const response = await axios.get(`${PROJECT_API_URL}/owner/${ownerId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching projects by owner: ', error);
        throw error;
    }
}