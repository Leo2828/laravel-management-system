import type { Column } from "./Column"

export interface Card {
    column: Column;
    id: number;
    column_id: number;
    name: string;
    description: string;
}