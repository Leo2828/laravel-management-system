import React, { useState, useEffect } from "react"
import { api } from "../services/api";
import { useParams } from "react-router-dom";
import type { Board } from "../types/Board";
import type { Column } from "../types/Column";
import type { BoardResponse } from "../types/BoardResponse";

function BoardPage(){
    const { id } = useParams();
    const { name } = useParams();

    const [board, setBoard] = useState<Board>({name:'', user_id:0, id:0, columns:[]});
    // const [column, setColumn] = useState<Column>({board, name:'', board_id:0, id:0});
    // const [BoardResponse, setBoardResponse] = useState<BoardResponse>({board, columns});

    const [columnId, setColumnId] = useState<number | null>(null);
    const [columnEditId, setColumnEditId] = useState<number | null>(null);
    const [cardEditId, setCardEditId] = useState<number | null>(null);

    const [columnCreateName, setColumnCreateName] = useState('');
    const [columnEditName, setColumnEditName] = useState('');

    const [cardCreateName, setCardCreateName] = useState('');
    const [cardCreateDescription, setCardCreateDescription] = useState('');
    const [cardEditName, setCardEditName] = useState('');
    const [cardEditDescription, setCardEditDescription] = useState('');

    const [showColumnInput, setShowColumnInput] = useState(false);

    useEffect(() => { 
        async function loadBoardData() {
            const board = await api.get<Board>(`/boards/${id}/${name}`);

            setBoard(board.data);
        }

        loadBoardData();
    }, [id, name]);

    async function handleColumnSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const response = await api.post<Board>(`/boards/${id}/columns`, {name: columnCreateName, position: 3});
        console.log(...board.columns?.);

        // setBoard(currentBoard => ({
        //     ...currentBoard,
        //     columns: [
        //         ...currentBoard.columns,
        //         response.data,
        //     ]
        // }));

        setShowColumnInput(false);
        setColumnCreateName('');
    }

    async function handleCardSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const response = await api.post(`/columns/${columnId}/cards`, {title: cardCreateName, description: cardCreateDescription, position: 1})

        setColumnId(null);
        setCardCreateName('');
    }

    async function deleteColumn(columnId: number) {
        const response = await api.delete(`/boards/${id}/columns/${columnId}`);
    }

    async function deleteCard(columnId: number, cardId: number) {
        const response = await api.delete(`/columns/${columnId}/cards/${cardId}`);
    }

    async function updateColumn(columnId: number) {
        const response = await api.patch(`/boards/${id}/columns/${columnId}`, {name: columnEditName, position: 3})

        setColumnEditId(null);
        setColumnEditName('');
    }

    async function updateCard(columnId: number, cardId: number) {
        const response = await api.patch(`/columns/${columnId}/cards/${cardId}`, {title: cardEditName, description: cardEditDescription, position: 1})
        
        setCardEditId(null);
        setCardEditName('');
        setCardEditDescription('');
    }

    if (!board) {
        return null;
    }

    return(
        <section>
            <h1>{board.name}</h1>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                {/* {board.columns.map((column: any) => 
                    <div key={column.id} style={{ width: '150px', border: 'red solid 1px', padding: '10px' }}>
                        <h1>{column.name}</h1>
                        <div>
                            {column.cards.map((card: any) =>
                            <div key={card.id}> 
                                    <span>{card.title} </span>
                                    <button onClick={() => deleteCard(column.id, card.id)}>Delete</button>
                                    <button onClick={() => setCardEditId(card.id)}>Edit</button>
                                    {cardEditId === card.id && (
                                        <div>                    
                                            <input type="text" value={cardEditName} onChange={(event) => setCardEditName(event.target.value)} />
                                            <input type="text" value={cardEditDescription} onChange={(event) => setCardEditDescription(event.target.value)} />
                                            <button onClick={() => updateCard(column.id, card.id)}>Send</button>                                           
                                        </div>
                                    )}
                            </div>
                            )}
                            <br />
                            <br />
                        <button type="submit" onClick={() => setColumnId(column.id)}>Create card</button>
                        {columnId === column.id && (
                            <form onSubmit={handleCardSubmit}>
                                <input type="text" value={cardCreateName} onChange={(event) => setCardCreateName(event.target.value)} />
                                <input type="text" value={cardCreateDescription} onChange={(event) => setCardCreateDescription(event.target.value)} />
                                <button type="submit">Send</button>
                            </form>
                        )}
                        </div>
                        <br />
                        <br />
                        <button onClick={() => deleteColumn(column.id)}>Delete Column</button>
                        <button onClick={() => setColumnEditId(column.id)}>Edit Column</button>
                        {columnEditId === column.id && (
                            <div>
                                <input type="text" value={columnEditName} onChange={(event) => setColumnEditName(event.target.value)} />
                                <button onClick={() => updateColumn(column.id)}>Send</button>
                            </div>
                        )}
                    </div>
                )} */}
            </div>
            <button type="submit" onClick={() => setShowColumnInput(!showColumnInput)}>Create column</button>
            {showColumnInput && (
                <form onSubmit={handleColumnSubmit}>
                    <input type="text" value={columnCreateName} onChange={(event) => setColumnCreateName(event.target.value)} />
                </form>
            )}
        </section>
    )
}

export default BoardPage