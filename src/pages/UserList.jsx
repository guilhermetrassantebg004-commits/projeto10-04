import { useEffect, useState } from 'react';
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function UserList () {
    const [users, setUsers] = useState([]);
    const fetchUsers = async () =>{
        const response= await api.get("/users");
        setUsers(response.data)
    };
    useEffect(() => {
        fetchUsers();
    }, [])
    const deleteUser = async (id) => {
          cconstonfirmDelete= window.confirm("tem certeza que deseja excluir esse usuário?")

         if(!confirmDelete){
            return
         }

         try {
            await api.delete(`/users/${id}`);
            fetchUsers();
            alert("Usuário excluído com sucesso");
         } catch (error) {
            console.error("Erro ao excluir usuário")
         }
    };
    return (
        <div className="container">
            <h1>Lista ao usuários</h1>
            {users.length === 0 && <p>Nenhum usuário cadrastado.</p>}
            
            {users.map((user) => (
                <div className="card" key={user.id}>
                    <div>
                        <strong>{user.nome}</strong>
                        <p>{user.email}</p>
                    </div>
                    <div className="actions">
                        <Link to={`/edit/${user.id}`}>
                            <button className="edit-btn"><Editar></Editar></button>
                        </Link>
                        <button className="delete-btn" onClick={() => deleteUser(user.id)}>excluir</button>
                    </div>
                </div>
            ))}
        </div>
    )
}
export default UserList;