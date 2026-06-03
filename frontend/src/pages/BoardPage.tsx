import { useState, useEffect } from "react"
import { api } from "../services/api";
import { useParams } from "react-router-dom";

function BoardPage(){
    const { id } = useParams();
    const { name } = useParams();
    const [board, setBoard] = useState<any[]>([]);;

    useEffect(() => { 
            async function loadBoardData() {
                const board = await api.get(`/boards/${id}/${name}`);

                console.log(board.data);
                setBoard(board.data);
            }
    
            loadBoardData();
        }, []);
    return(
        <section>
            <h1>{board}</h1>
        </section>
    )
}

export default BoardPage