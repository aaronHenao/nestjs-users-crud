export class UsersApplicationBaseResponse<T> {
    statusCode: number;
    message: string;
    data: T;
}