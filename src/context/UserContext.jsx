import { createContext, useContext, useReducer, useEffect } from 'react';

const UserContext = createContext();

const initialState = {
    isLoggedIn: false,
    user: null,
    wishlist: [],
    orders: [
        {
            id: "ORD-001",
            date: "2024-12-15",
            status: "Delivered",
            items: [
                { name: "Hydrating Rose Serum", quantity: 1, price: 48 },
                { name: "Gentle Foam Cleanser", quantity: 2, price: 28 }
            ],
            total: 104
        },
        {
            id: "ORD-002",
            date: "2024-12-20",
            status: "In Transit",
            items: [
                { name: "Vitamin C Brightening Cream", quantity: 1, price: 56 }
            ],
            total: 56
        }
    ],
    loyaltyPoints: 450,
    skinProfile: {
        skinType: "combination",
        concerns: ["pores", "dullness"],
        routine: {
            morning: [
                { step: 1, product: "Gentle Foam Cleanser", time: "7:00 AM" },
                { step: 2, product: "Niacinamide Pore Serum", time: "7:05 AM" },
                { step: 3, product: "Oil Control Moisturizer", time: "7:10 AM" },
                { step: 4, product: "SPF 50 Daily Sunscreen", time: "7:15 AM" }
            ],
            evening: [
                { step: 1, product: "Gentle Foam Cleanser", time: "9:00 PM" },
                { step: 2, product: "Exfoliating AHA Toner", time: "9:05 PM" },
                { step: 3, product: "Retinol Night Treatment", time: "9:10 PM" }
            ]
        }
    }
};

function userReducer(state, action) {
    switch (action.type) {
        case 'LOGIN':
            return {
                ...state,
                isLoggedIn: true,
                user: action.payload
            };
        case 'LOGOUT':
            return {
                ...state,
                isLoggedIn: false,
                user: null
            };
        case 'ADD_TO_WISHLIST':
            if (state.wishlist.find(item => item.id === action.payload.id)) {
                return state;
            }
            return {
                ...state,
                wishlist: [...state.wishlist, action.payload]
            };
        case 'REMOVE_FROM_WISHLIST':
            return {
                ...state,
                wishlist: state.wishlist.filter(item => item.id !== action.payload)
            };
        case 'ADD_POINTS':
            return {
                ...state,
                loyaltyPoints: state.loyaltyPoints + action.payload
            };
        case 'ADD_ORDER':
            return {
                ...state,
                orders: [action.payload, ...state.orders]
            };
        case 'UPDATE_ROUTINE':
            return {
                ...state,
                skinProfile: {
                    ...state.skinProfile,
                    routine: action.payload
                }
            };
        case 'LOAD_USER':
            return action.payload;
        default:
            return state;
    }
}

export function UserProvider({ children }) {
    const [state, dispatch] = useReducer(userReducer, initialState);

    // Load user data from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('glowskin-user');
        if (savedUser) {
            try {
                const parsedUser = JSON.parse(savedUser);
                dispatch({ type: 'LOAD_USER', payload: parsedUser });
            } catch (e) {
                console.error('Failed to parse user from localStorage');
            }
        }
    }, []);

    // Save user data to localStorage on changes
    useEffect(() => {
        localStorage.setItem('glowskin-user', JSON.stringify(state));
    }, [state]);

    const login = (userData) => {
        dispatch({ type: 'LOGIN', payload: userData });
    };

    const logout = () => {
        dispatch({ type: 'LOGOUT' });
    };

    const addToWishlist = (product) => {
        dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    };

    const removeFromWishlist = (id) => {
        dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: id });
    };

    const isInWishlist = (id) => {
        return state.wishlist.some(item => item.id === id);
    };

    const addPoints = (points) => {
        dispatch({ type: 'ADD_POINTS', payload: points });
    };

    const addOrder = (order) => {
        dispatch({ type: 'ADD_ORDER', payload: order });
    };

    const updateRoutine = (routine) => {
        dispatch({ type: 'UPDATE_ROUTINE', payload: routine });
    };

    return (
        <UserContext.Provider value={{
            ...state,
            login,
            logout,
            addToWishlist,
            removeFromWishlist,
            isInWishlist,
            addPoints,
            addOrder,
            updateRoutine
        }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
