
import { User, Order, Address } from '../types';

// --- REAL BACKEND ARCHITECTURE NOTE ---
// In a production environment, this file would be replaced by API calls to your Node.js/Express server.
//
// Endpoints you would implement on your backend:
// POST /api/auth/google  -> Verifies ID Token, checks DB, creates/returns user.
// POST /api/auth/login   -> Verifies email/password hash.
// POST /api/auth/register -> Creates new user in SQL/NoSQL db.
// GET  /api/orders       -> Returns orders for the authenticated user.
// POST /api/orders       -> Creates a new order.
// POST /api/user/address -> Saves a new address for the user.
//
// For this demo, we simulate the database and network latency locally.
// --------------------------------------

const USERS_DB_KEY = 'sasmeva_users_db';
const ORDERS_DB_KEY = 'sasmeva_orders_db';

// Helper to get "User DB"
const getUserDatabase = (): User[] => {
    const stored = localStorage.getItem(USERS_DB_KEY);
    return stored ? JSON.parse(stored) : [];
};

// Helper to save to "User DB"
const saveUserDatabase = (users: User[]) => {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
};

// Helper to get "Orders DB"
const getOrderDatabase = (): Order[] => {
    const stored = localStorage.getItem(ORDERS_DB_KEY);
    return stored ? JSON.parse(stored) : [];
};

// Helper to save to "Orders DB"
const saveOrderDatabase = (orders: Order[]) => {
    localStorage.setItem(ORDERS_DB_KEY, JSON.stringify(orders));
};

export const authService = {
    // 1. SIMULATE GOOGLE OAUTH FLOW & BACKEND VERIFICATION
    continueWithGoogle: async (): Promise<User> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // In a real app, Google GIS returns an ID Token here.
                // We are simulating a successful token response from Google.
                
                // Mock data that would come from decoding the Google JWT
                const mockGoogleProfile = {
                    email: `user_${Math.floor(Math.random() * 1000)}@gmail.com`,
                    firstName: 'Alex',
                    lastName: 'Morgan',
                    googleId: `google_${Date.now()}`,
                    avatar: 'https://lh3.googleusercontent.com/a/default-user=s96-c'
                };

                // Backend Logic: Check if user exists in DB
                const db = getUserDatabase();
                let user = db.find(u => u.email === mockGoogleProfile.email);

                if (!user) {
                    // Create new user (Registration)
                    user = {
                        id: `user_${Date.now()}`,
                        firstName: mockGoogleProfile.firstName,
                        lastName: mockGoogleProfile.lastName,
                        email: mockGoogleProfile.email,
                        googleId: mockGoogleProfile.googleId,
                        avatar: mockGoogleProfile.avatar,
                        hasUsedWelcomeVoucher: false,
                        addresses: []
                    };
                    db.push(user);
                    saveUserDatabase(db);
                }
                
                // Ensure existing users have addresses array if they don't (migration fix)
                if (!user.addresses) {
                    user.addresses = [];
                    saveUserDatabase(db);
                }

                // Return the user (simulating a JWT response/session)
                resolve(user);
            }, 1500); // Network delay simulation
        });
    },

    // 2. STANDARD LOGIN
    login: async (email: string, password?: string): Promise<User> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const db = getUserDatabase();
                const user = db.find(u => u.email.toLowerCase() === email.toLowerCase());

                // For demo, we accept any password if the user exists
                if (user) {
                     // Ensure existing users have addresses array (migration fix)
                    if (!user.addresses) {
                        user.addresses = [];
                        saveUserDatabase(db);
                    }
                    resolve(user);
                } else {
                    reject(new Error('User not found. Please sign up.'));
                }
            }, 1000);
        });
    },

    // 3. STANDARD REGISTRATION
    register: async (data: { firstName: string; lastName: string; email: string; password?: string }): Promise<User> => {
         return new Promise((resolve, reject) => {
            setTimeout(() => {
                const db = getUserDatabase();
                if (db.find(u => u.email.toLowerCase() === data.email.toLowerCase())) {
                    reject(new Error('Email already exists. Please sign in.'));
                    return;
                }

                const newUser: User = {
                    id: `user_${Date.now()}`,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    email: data.email,
                    hasUsedWelcomeVoucher: false,
                    addresses: []
                    // In a real app, hash the password here
                };

                db.push(newUser);
                saveUserDatabase(db);
                resolve(newUser);
            }, 1200);
        });
    }
};

export const orderService = {
    // 1. GET ORDERS (GET /api/orders/list?userId={id})
    getUserOrders: async (userId: string): Promise<Order[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const db = getOrderDatabase();
                // Filter orders by userId
                const userOrders = db.filter(order => order.userId === userId);
                // Sort by date descending
                userOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                resolve(userOrders);
            }, 800); // Simulate network latency
        });
    },

    // 2. CREATE ORDER (POST /api/orders/create)
    createOrder: async (order: Order): Promise<Order> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // 1. Save Order
                const orderDb = getOrderDatabase();
                orderDb.push(order);
                saveOrderDatabase(orderDb);

                // 2. Update User Voucher Status if they used it (implicitly or explicitly logic)
                // For this requirement: "After the first transaction... voucher must disappear".
                // We simply mark the user as having purchased.
                if (order.userId) {
                    const userDb = getUserDatabase();
                    const userIndex = userDb.findIndex(u => u.id === order.userId);
                    if (userIndex !== -1) {
                        userDb[userIndex].hasUsedWelcomeVoucher = true;
                        saveUserDatabase(userDb);
                    }
                }

                resolve(order);
            }, 1000);
        });
    },

    // 3. GET SINGLE ORDER (Simulate retrieval for tracking page)
    getOrderById: async (orderId: string): Promise<Order | undefined> => {
        return new Promise((resolve) => {
             const db = getOrderDatabase();
             const order = db.find(o => o.id === orderId);
             resolve(order);
        });
    }
};

export const userService = {
    // POST /save-address
    saveAddress: async (userId: string, newAddress: Omit<Address, 'id'>): Promise<Address | null> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const db = getUserDatabase();
                const userIndex = db.findIndex(u => u.id === userId);
                
                if (userIndex === -1) {
                    resolve(null);
                    return;
                }

                const user = db[userIndex];
                if (!user.addresses) user.addresses = [];

                // If set as default, unset others
                if (newAddress.isDefault) {
                    user.addresses.forEach(a => a.isDefault = false);
                } else if (user.addresses.length === 0) {
                    // First address always default
                    newAddress.isDefault = true;
                }

                // Check duplicates
                const isDuplicate = user.addresses.some(addr =>
                    addr.fullName.toLowerCase().trim() === newAddress.fullName.toLowerCase().trim() &&
                    addr.address.toLowerCase().trim() === newAddress.address.toLowerCase().trim() &&
                    addr.city.toLowerCase().trim() === newAddress.city.toLowerCase().trim()
                );

                if (isDuplicate) {
                    resolve(null); 
                    return;
                }

                const addressWithId: Address = { 
                    ...newAddress, 
                    id: `addr_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`
                };

                if (addressWithId.isDefault) {
                    user.addresses.unshift(addressWithId);
                } else {
                    user.addresses.push(addressWithId);
                }

                db[userIndex] = user;
                saveUserDatabase(db);
                
                resolve(addressWithId);
            }, 600);
        });
    },

    // DELETE /delete-address
    deleteAddress: async (userId: string, addressId: string): Promise<Address[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const db = getUserDatabase();
                const userIndex = db.findIndex(u => u.id === userId);
                if (userIndex === -1) { resolve([]); return; }

                const user = db[userIndex];
                const prevDefault = user.addresses.find(a => a.id === addressId)?.isDefault;

                user.addresses = user.addresses.filter(a => a.id !== addressId);
                
                // If we deleted the default, set the new first one as default
                if (prevDefault && user.addresses.length > 0) {
                    user.addresses[0].isDefault = true;
                }

                db[userIndex] = user;
                saveUserDatabase(db);
                resolve(user.addresses);
            }, 500);
        });
    },

    // PUT /update-address
    updateAddress: async (userId: string, updatedAddress: Address): Promise<Address[]> => {
         return new Promise((resolve) => {
            setTimeout(() => {
                const db = getUserDatabase();
                const userIndex = db.findIndex(u => u.id === userId);
                if (userIndex === -1) { resolve([]); return; }

                const user = db[userIndex];
                
                // If setting as default, unset others
                if (updatedAddress.isDefault) {
                    user.addresses.forEach(a => a.isDefault = false);
                }

                const addrIndex = user.addresses.findIndex(a => a.id === updatedAddress.id);
                if (addrIndex !== -1) {
                    user.addresses[addrIndex] = updatedAddress;
                }

                // Re-sort so default is top
                user.addresses.sort((a, b) => (b.isDefault ? 1 : 0) - (a.isDefault ? 1 : 0));

                db[userIndex] = user;
                saveUserDatabase(db);
                resolve(user.addresses);
            }, 500);
        });
    }
};