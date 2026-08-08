import { render, screen} from '@testing-library/react';
import user from '@testing-library/user-event';
import UserForm from './UserForm';

test("it's shows two inputs and a button", () => {
    render(<UserForm/>);

    const inputs = screen.getAllByRole('textbox');
    const button = screen.getByRole('button');

    expect(inputs).toHaveLength(2);
    expect(button).toBeInTheDocument();
});

const formSubmited = async() => {
    const mock = jest.fn();
    render(<UserForm onUserAdd={mock}/>);
 
    // const [nameInput, emailInput] = screen.getAllByRole("textbox");
    const nameInput = screen.getByTestId("user-name-input");
    const emailInput = screen.getByTestId("user-email-input");
    const button = screen.getByRole('button');
    
    // await user.click(nameInput);
    // await user.keyboard("jane");
    await user.type(nameInput, "jane");
    
    // await user.click(emailInput);
    // await user.keyboard("jane@jane.com");
    await user.type(emailInput, "jane@jane.com");

    await user.click(button);

    return {
        mock,
        nameInput,
        emailInput
    };
};

test("it calls onUserAdd when the form is submitted", async () => {
    const { mock } = await formSubmited();

    expect(mock).toHaveBeenCalled();
    expect(mock).toHaveBeenCalledWith({ name: "jane", email: "jane@jane.com" });
});

test("empties the two inputs when form is submitted", async () => {
    const { nameInput, emailInput } = await formSubmited();

    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
});