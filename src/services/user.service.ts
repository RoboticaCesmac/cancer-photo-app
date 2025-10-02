import { User } from "../types/user.type";

const UserService = {

    // AUTENTICAÇÃO
    login: async (email: string, password:string): Promise<{success: boolean}>=> {
        await new Promise((resolve) => setTimeout(() => resolve(1), 1000));

        if (email == 'teste@teste.com' && password == '123456')
            return {success: true};
        else
            return {success: false};
    },
    // -------------------------------------------------
    register: async (user: User): Promise<{success: boolean}>=> {
        await new Promise((resolve) => setTimeout(() => resolve(1), 1000));
        return {success: true};
    }
}

export const useUserService = () => UserService;