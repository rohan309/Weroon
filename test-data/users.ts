
import { faker } from '@faker-js/faker';
import { requiredEnv } from '../config/user-env';

export const users = {
    // Organization manager
    orgManager: {
        email: requiredEnv('USER_EMAIL')
    },

    // Property manager
    manager: {
        email: 'sophie@example.com'
    },

    // Employee
    employee: {
        email: 'mehdi.arnaud@example.com'
    }
};

// Get fixed test user details
export type UserRole = keyof typeof users;

export function getUser(role: UserRole) {
    return users[role];
}

// Generate dynamic guest user details
export function getGuestUser() {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
        firstName,
        lastName,
        email: `${firstName}.${lastName}@yopmail.com`.toLowerCase()
    };
}
