import { createContext, useContext, useState, useEffect } from 'react';

// Simple in-memory database for users (temporary until Google Auth is implemented)
const userDatabase = new Map();

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('futureteach-user');
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
                // Also add to our "database" if not there
                if (!userDatabase.has(parsedUser.email)) {
                    userDatabase.set(parsedUser.email, parsedUser);
                }
            } catch (e) {
                localStorage.removeItem('futureteach-user');
            }
        }
        setIsLoading(false);
    }, []);

    // Register a new user
    const register = async (email, password, name) => {
        // Check if user already exists
        if (userDatabase.has(email)) {
            throw new Error('User with this email already exists');
        }

        const newUser = {
            id: `user_${Date.now()}`,
            email,
            name,
            password, // In production, this should be hashed
            createdAt: new Date().toISOString(),
            assessmentCompleted: false,
            roadmap: null,
        };

        // Save to "database"
        userDatabase.set(email, newUser);

        // Save session (without password)
        const sessionUser = { ...newUser };
        delete sessionUser.password;
        setUser(sessionUser);
        localStorage.setItem('futureteach-user', JSON.stringify(sessionUser));

        console.log('User registered:', email);
        console.log('Current database:', Array.from(userDatabase.entries()));

        return sessionUser;
    };

    // Login existing user
    const login = async (email, password) => {
        const existingUser = userDatabase.get(email);

        if (!existingUser) {
            throw new Error('No account found with this email');
        }

        if (existingUser.password !== password) {
            throw new Error('Incorrect password');
        }

        // Save session (without password)
        const sessionUser = { ...existingUser };
        delete sessionUser.password;
        setUser(sessionUser);
        localStorage.setItem('futureteach-user', JSON.stringify(sessionUser));

        return sessionUser;
    };

    // Logout
    const logout = () => {
        setUser(null);
        localStorage.removeItem('futureteach-user');
    };

    // Update user data (e.g., after assessment)
    const updateUser = (updates) => {
        if (!user) return;

        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('futureteach-user', JSON.stringify(updatedUser));

        // Also update in database
        const dbUser = userDatabase.get(user.email);
        if (dbUser) {
            userDatabase.set(user.email, { ...dbUser, ...updates });
        }
    };

    // Get all registered users (for debugging)
    const getAllUsers = () => {
        return Array.from(userDatabase.values()).map(u => {
            const user = { ...u };
            delete user.password;
            return user;
        });
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            register,
            login,
            logout,
            updateUser,
            getAllUsers,
            isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
