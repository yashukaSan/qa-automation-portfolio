import userJson from './users.json';
import checkoutJson from './checkout.json';
import invalidLoginJson from './invalid-login.json';
import type { AllowedUser, BlockedUser, CheckoutDetails, InvalidLogin } from './types.ts';

export const allowedUsers: AllowedUser[] = userJson.allowed;
export const blockedUsers: BlockedUser[] = userJson.blocked;
export const checkoutDetails: CheckoutDetails = checkoutJson.valid;
export const invalidLofin: InvalidLogin = invalidLoginJson;

const standard = allowedUsers.find((u)=> u.type === 'standard');
if(!standard) throw new Error('data/users.json must contain a "standard" user');
export const standardUser : AllowedUser = standard;