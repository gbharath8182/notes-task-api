const buildNoteFilter = (query) => {

    const filter = {};

    // Validate completion status
    if (query.completed !== undefined) {

        if (query.completed !== 'true' && query.completed !== 'false') {
            throw new Error('Invalid completed value. Use true or false');
        }

        filter.completed = query.completed === 'true';
    }

    // Validate title
    if (query.title !== undefined) {

        if (query.title.trim() === '') {
            throw new Error('Title filter cannot be empty');
        }

        filter.title = {
            $regex: query.title,
            $options: 'i'
        };
    }

    return filter;
};

module.exports = buildNoteFilter;