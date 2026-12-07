import { useState } from "react";
import type { Board } from "../types/Board";
import { Link } from "react-router-dom";

interface BoardItemProps {
    board: Board;
    onUpdate: (id: number, name: string) => Promise<boolean>;
    onDelete: (id: number) => Promise<void>;
}

export function BoardItem({ board, onUpdate, onDelete }: BoardItemProps) {
    const [editBoardName, setEditBoardName] = useState<string>('');
    const [isEditing, setIsEditing] = useState<boolean>(false);

    async function handleUpdate() {
        const ok = await onUpdate(board.id, editBoardName);
        if (ok) setIsEditing(false);
    }

    return (
        <div>
            {isEditing ? (
                <input type="text" value={editBoardName} onChange={(event) => setEditBoardName(event.target.value)} onBlur={handleUpdate} />
            ) : (
                <span><Link to={`/boards/${board.id}/${board.name}`}>{board.name}</Link></span>
            )}

            <button onClick={() => {setIsEditing(true); setEditBoardName(board.name)}}>Edit</button>
            <button onClick={() => onDelete(board.id)}>Delete</button>
        </div>
    )
}