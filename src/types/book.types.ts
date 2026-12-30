export interface BookInput {
    title: string;
    author: string;
    publicationYear: number;
    genre: string;
}

export interface BookInterface extends BookInput {
    readonly id : String;
}

export const Books : BookInterface[] = [
    {
        id: 'c87ccf54-8537-4e9c-ae8b-75f45b0432b9',
        title: 'The Woman Who Had Two  Navels',
        author: 'Nick Joaquin',
        publicationYear: 1961,
        genre: 'Fiction'
    }, 
    {
        id: '66a3ca65-fe62-4ee1-8ba4-b7c456645d6e',
        title: 'ABNKKBSNPLAko?!',
        author: 'Bob Ong',
        publicationYear: 2000,
        genre: 'Autobiography'
    },
    {
        id: '39a76dca-ad16-4ff9-b45b-84409ac383d3',
        title: 'The 48 Laws of Power',
        author: 'Robert Greene',
        publicationYear: 1998,
        genre: 'Self-Help'
    }
]