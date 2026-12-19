export interface AllowedUser { type: string; username: string}
export interface BlockedUser { type: string; username: string; expectedError: string}
export interface CheckoutDetails{ firstName: string; lastName: string; postalCode: string } 
export interface InvalidLogin { username: string; password: string }