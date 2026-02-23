function User(userId, email, role , name, password, profile){
    return {
        userId,
        role,
        email,
        name,
        password,
        profile
    }
}

export default User;