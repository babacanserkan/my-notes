type User = {
    id: string;
    email: string;
    password: string;
    isAuthenticated?: boolean;
}

type CurrentUser = Omit<User, 'password'>;

export type { User, CurrentUser };