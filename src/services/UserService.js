export const USER_API_URL = "http://localhost:8088/api/users"

export const getIssuesByUserId = async (userId) => {
    try {
        const response = await fetch(`${USER_API_URL}/${userId}/issues`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            return [];
        }
        const issues = await response.json();
        return issues;
    } catch (error) {
        console.error('Error fetching user issues:', error);
        return [];
    }
}

export const getAllAssignees = async () => {
    try {
        const response = await fetch(`${USER_API_URL}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) 
        {
            return [];
        }
        const users = await response.json();
        // Filter only assignees (role = 1)
        const assignees = Array.isArray(users) ? users.filter(u => u.role === 1) : [];
        return assignees;
    } 
    catch (error) 
    {
        console.error('Error fetching assignees ', error);
        return [];
    }
}
 
export const login = async (email, password) => {
    try{
    const response = await fetch(`${USER_API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });
    if (!response.ok) 
        {
            return { success: false, user: null, userId: null };
        }
        const userData = await response.json();
        const roleValue =userData.role;
        const user = {
            userId: userData.userId,
            role: roleValue,
            email: userData.email,
            name: userData.name,
            password: userData.password,
            profile: userData.profile || null
        };
        return { success: true, user: user, userId: userData.userId };
    } 
    catch (error) 
    {
        console.error('Login error:', error);
        return { success: false, user: null, userId: null };
    }
 
}
export const registerUser = async (email, name, password, role, profile) => {
    try {
        const response = await fetch(`${USER_API_URL}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, name, password, role, profile }),
        });
        if (!response.ok) {
            if (response.status === 409) {
                const errorText = await response.text();
                return { success: false, user: null, message: errorText || 'Email already exists' };
            }
            return { success: false, user: null, message: 'Registration failed' };
        }
        const userData = await response.json();
        return { success: true, user: userData };
    } catch (error) {
        console.error('Registration error:', error);
        return { success: false, user: null, message: 'Network error. Please try again.' };
    }
};