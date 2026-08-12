import { act, render, screen } from '@testing-library/react';
import RepositoriesListItem from './RepositoriesListItem';
import { MemoryRouter } from 'react-router';


// jest.mock('../tree/FileIcon.js', () => {
//     return () => {
//         return 'File Icon Component';
//     };
// });
const renderComponent = () => {
    const repository = {
        stargazers_count: 5, 
        open_issues: 1, 
        forks: 30, 
        language: 'JavaScript',
        full_name: 'facebook/react', 
        description: 'A js library', 
        owner: {
            login: 'facebook'
        }, 
        name: 'react',
        html_url: 'https://github.com/facebook/react'
    };

    render(
        <MemoryRouter
        future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
        }}
        >
            <RepositoriesListItem repository={repository} />
        </MemoryRouter>
    );
    return { repository };
};

test("show a link to github hompage for this repository", async() => {
    const { repository } = renderComponent();
    //screen.debug();
    // await act(async() => {

    // });
    await screen.findByRole('img', {
        name: 'JavaScript'
    })
    const link = screen.getByRole('link', {
        name: /github repository/i
    });
    expect(link).toHaveAttribute('href', repository.html_url);
});

test("shows a fileicon with the approprite icon", async() => {
    renderComponent();
    const icon = await screen.findByRole('img', {
        name: 'JavaScript'
    })
    
    expect(icon).toHaveClass('js-icon');
});

test("shows a link to the code editor page", async() => {
    const { repository } = renderComponent();
    const link = await screen.findByRole('link', {
        name: new RegExp(repository.owner.login)
    })
    
    expect(link).toHaveAttribute('href', `/repositories/${repository.full_name}`);
});