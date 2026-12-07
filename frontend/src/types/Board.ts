import type { Column } from "./Column";

export interface Board {
    id: number;
    user_id: number;
    name: string;
    columns?: Column[];
}