import { render, screen } from '@testing-library/react';
import RepositoriesSummary from './RepositoriesSummary';

const repository = {
    stargazers_count: 5, 
    open_issues: 1, 
    forks: 30, 
    language: 'JavaScript'
};

test("disolays the primary language of repository", () => {
    render(<RepositoriesSummary repository={repository}/>);
    const language = screen.queryByText('JavaScript');
    if (repository.language) {
        expect(language).toBeInTheDocument();
    } else {
        expect(language).not.toBeInTheDocument();
    }
});

test("disolays infrmation about repository", () => {
    render(<RepositoriesSummary repository={repository}/>);
    
    for (let key in repository) {
        const value = repository[key];
        if (value === null) continue;
        const element = screen.queryByText(new RegExp(value));

        expect(element).toBeInTheDocument();
    }
});