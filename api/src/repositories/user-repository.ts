import {User} from '@/entities/User'

export interface UserRepository {
    create(user: User): Promise<User | null>
    findByEmail(email: string): Promise<User | null>
    findById(id: string): Promise<User | null>
    update(id: string, data: Partial<User>): Promise<User | null>
}