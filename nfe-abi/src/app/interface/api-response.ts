export interface ApiResponse<T> {
    items: T[];
    page: number;
    pageSize: number;
    hasNext: boolean;
}
