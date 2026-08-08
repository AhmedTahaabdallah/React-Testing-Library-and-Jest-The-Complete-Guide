import { useState } from "react";

const useUsers = () => {
    const [users, setUsers] = useState([]);

    const onUserAdd = (user) => {
        setUsers([...users, user]);
    };
    
    return {
        users,
        onUserAdd
    };
};

export default useUsers;