const buildNoteFilter = (query) => {

    const filter = {};

    // Validate completion status.
    if (query.completed !== undefined) {

        if (query.completed !== 'true' && query.completed !== 'false') {
            throw new Error('Invalid completed value. Use true or false');
        }

        filter.completed = query.completed === 'true';
    }

    // Validate and apply title filter.
    if (query.title !== undefined) {

        if (
            typeof query.title !== 'string' ||
            query.title.trim() === ''
        ) {
            throw new Error('Title filter cannot be empty');
        }

        filter.title = {
            $regex: query.title.trim(),
            $options: 'i'
        };
    }

    return filter;
};

module.exports = buildNoteFilter;