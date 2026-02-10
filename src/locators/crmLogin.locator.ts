import { ENV } from '../../configs/env/env.helper';
import { LocatorDefinition } from '../types/locator.types';

export type LocatorMap = Record<string, LocatorDefinition>;

export const crmLoginLocators = {
    emailInput: {
        strategy: 'name',
        value: 'email',
    },

    passwordInput: {
        strategy: 'name',
        value: 'password',
    },

    loginButton: {
        strategy: 'text',
        value: 'Log In',
    },

} as const satisfies LocatorMap;
