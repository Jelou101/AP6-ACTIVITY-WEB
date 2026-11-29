function registerUser(userData) {
    console.log('📝 Registering user:', userData.email);
    
    let users = getFromStorage('users') || [];
    
    // Check if email exists
    if (users.some(user => user.email === userData.email)) {
        return { success: false, message: 'Email already registered.' };
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        password: userData.password,
        created_at: new Date().toISOString()
    };
    
    users.push(newUser);
    saveToStorage('users', users);
    
    return { 
        success: true, 
        message: 'Account created successfully!',
        user: { id: newUser.id, name: newUser.name, email: newUser.email }
    };
}

function loginUser(email, password) {
    console.log('🔐 Logging in user:', email);
    
    const users = getFromStorage('users') || [];
    const user = users.find(u => u.email === email);
    
    if (user && user.password === password) {
        const sessionUser = {
            id: user.id,
            name: user.name,
            email: user.email
        };
        saveToStorage('currentUser', sessionUser);
        return { 
            success: true, 
            message: 'Login successful!',
            user: sessionUser
        };
    }
    
    return { success: false, message: 'Invalid email or password.' };
}

console.log('🔐 auth.js loaded successfully!');