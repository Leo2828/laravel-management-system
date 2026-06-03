import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "react-router-dom";

function BoardPage() {
    const [username, setUsername] = useState('');
    const [boards, setBoards] = useState<any[]>([]);
    const [editBoardName, setEditBoardName] = useState('');
    const [createBoardName, setCreateBoardName] = useState('');
    const [editingBoardId, setEditingBoardId] = useState<number | null>(null);
    const [createBoard, setCreateBoard] = useState(false);

    useEffect(() => {
        async function loadUserData() {
            const user = await api.get('/me');

            const username = user.data.username;
            setUsername(username);

            const boards = await api.get(`/users/${username}/boards`);

            setBoards(boards.data);
        }
        loadUserData();
    }, []);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const response = await api.post(`/users/${username}/boards`, {name: createBoardName});

        setBoards(currentBoards => [
            ...currentBoards,
            response.data
        ]);

        setCreateBoardName('');
        setCreateBoard(false);
    }

    async function updateBoard(id: number) {
        const response = await api.patch(`/boards/${id}`, {name: editBoardName})

        setBoards(currentBoards => 
            currentBoards.map(board => board.id === id ? response.data : board)
        );

        setEditBoardName('');
        setEditingBoardId(null);
    }

    async function deleteBoard(id: number) {
        await api.delete(`/boards/${id}`)

        setBoards(currentBoards =>
            currentBoards.filter(board => board.id !== id)
        );
    }

    return (
        <section>
            <h1>Board of {username}</h1>

            {boards.map((board) => 
                <div key={board.id}>
                    {editingBoardId === board.id ? (
                        <input type="text" value={editBoardName} onChange={(event) => setEditBoardName(event.target.value)} onBlur={() => updateBoard(board.id)}/>
                    ) : (
                        <span><Link to={`/boards/${board.id}/${board.name}`}>{board.name}</Link></span>
                    )}

                    <button onClick={() => {
                        setEditBoardName(board.name); 
                        setEditingBoardId(board.id);
                    }}>Edit</button>
                    <button onClick={() => deleteBoard(board.id)}>Delete</button>
                </div>
            )}

            <button onClick={() => setCreateBoard(true)}>Create board</button>
            {createBoard && (
                <form onSubmit={handleSubmit}>
                    <input type="text" value={createBoardName} onChange={(event) => setCreateBoardName(event.target.value)}></input>
                    <button type="submit">Create</button>
                </form>
            )}
        </section>
    )
}

export default BoardPage;