export class AuthUser {
    id: string;
    username: string;
    email: string;
    is_staff: boolean;
    first_name?: string;
    last_name?: string;
}

export class User {
    user: AuthUser;
    groups: string[];
    customer_id?: number;
    customer_type?: string;
    message?: string;
}
