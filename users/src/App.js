import UserForm from './UserForm';
import UserList from './UserList';
import useUsers from './useUsers';

function App() {
  const {users, onUserAdd} = useUsers();

  return (
    <div>
      <UserForm onUserAdd={onUserAdd} />
      <hr />
      <UserList users={users} />
    </div>
  );
}

export default App;
