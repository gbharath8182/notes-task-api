const buildNoteFilter = (query) => {

    const filters = {};

    const { completed } = query;

    if (completed !== undefined) {
        filters.completed = completed === 'true';
    }

    return filters;
};

module.exports = buildNoteFilter;