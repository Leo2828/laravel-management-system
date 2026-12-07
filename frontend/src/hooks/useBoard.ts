import { useState } from "react";
import { api } from "../services/api";
import type { Board } from "../types/Board";
import { getErrorMessage } from "../utils/getErrorMessage";
import type { User } from "../types/User";

export function useBoard() {
    const [boards, setBoards] = useState<Board[]>([]);
    const [username, setUsername] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    async function loadBoards() {
        try {
            setError(null);
            const userResponse = await api.get<User>('/me');

            const user = userResponse.data;
            setUsername(user.username);

            const boardsResponse = await api.get<Board[]>(`/users/${user.username}/boards`);

            setBoards(boardsResponse.data)
        } catch(err) {
            setError(getErrorMessage(err));
        }
    }

    async function createBoard(createBoardName: string):Promise<boolean> {
        try {
            setError(null);
            const response = await api.post<Board>(`/users/${username}/boards`, {name: createBoardName});

            setBoards(currentBoard => [
                ...currentBoard,
                response.data
            ]);

            return true;
        } catch (err) {
            setError(getErrorMessage(err));
            return false;
        } 
    }

    async function updateBoard(id: number, name: string): Promise<boolean> {
        try {
            setError(null);
            const response = await api.patch<Board>(`/boards/${id}`, {name})

            setBoards(currentBoards =>
                currentBoards.map(board => board.id === id ? response.data : board)
            );

            return true;
        } catch (err) {
            setError(getErrorMessage(err));
            return false;
        } 
    }

    async function deleteBoard(id: number) {
        try {
            setError(null);
            await api.delete(`/boards/${id}`)

            setBoards(currentBoards =>
                currentBoards.filter(board => board.id !== id)
            );
        } catch (err) {
            setError(getErrorMessage(err));
        }
    }

    return { loadBoards, createBoard, updateBoard, deleteBoard, error, boards, username };
}