import { useEffect, useState } from "react";
import { useBoard } from "../hooks/useBoard";
import { BoardItem } from "../components/BoardItem";

function BoardsPage() {
    const { createBoard, error, username, boards, loadBoards, updateBoard, deleteBoard } = useBoard();

    const [isCreating, setIsCreating] = useState<boolean>(false);
    const [createBoardName, setCreateBoardName] = useState<string>('');

    useEffect(() => {
        loadBoards();
    }, []);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const ok = await createBoard(createBoardName);
        if (ok) setIsCreating(false); setCreateBoardName('');
    }

    return (
        <section>
            <h1>Board of {username}</h1>

            {boards.map((board) =>
                <BoardItem key={board.id} board={board} onUpdate={updateBoard} onDelete={deleteBoard} />
            )}

            <button onClick={() => setIsCreating(true)}>Create board</button>
            {isCreating && (
                <form onSubmit={handleSubmit}>
                    <input type="text" value={createBoardName} onChange={(event) => setCreateBoardName(event.target.value)} />
                    <button type="submit">Create</button>
                </form>
            )}
            
            {error && (<p role="alert">{error}</p>)}
        </section>
    )
}

export default BoardsPage;