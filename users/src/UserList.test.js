import { render, screen, within} from '@testing-library/react';
import UserList from './UserList';

const renderComponent = () => {
    const users = [
        { name: 'user1', email: 'user1@gmail.com'},
        { name: 'user2', email: 'user2@gmail.com'},
    ];
    const { container } = render(<UserList users={users}/>);

    return {
        users,
        container
    };
};

test("render one row peer user", () => {
    renderComponent();

    // const rows = screen.getAllByRole('rowgroup');
    const rows = within(screen.getByTestId('users')).getAllByRole('row');

    expect(rows).toHaveLength(2);
});

test("render one row peer user with container", () => {
    // no need to add data-testid to UserList component
    const { container } = renderComponent();

    const rows = container.querySelectorAll('tbody tr');

    expect(rows).toHaveLength(2);
});

test("render email and name for each user", () => {
    const { users } = renderComponent();

    const rows = within(screen.getByTestId('users')).getAllByRole('row');

    for (let user of users) {
        const name = screen.getByRole('cell', { name: user.name });
        const email = screen.getByRole('cell', { name: user.email });

        expect(name).toBeInTheDocument();
        expect(email).toBeInTheDocument();
    }
});