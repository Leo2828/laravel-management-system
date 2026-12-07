import type { Board } from "./Board";
import type { Column } from "./Column";

export interface BoardResponse {
    board: Board;
    columns: Column;
}