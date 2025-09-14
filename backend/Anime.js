const mongoose = require('mongoose');

const animeSchema = new mongoose.Schema({
    title: String,
    status: {
        type: String,
        enum: ['Watching', 'Completed', 'On Hold', 'Dropped', 'Plan to Watch'],
        default: 'Plan to Watch'
    },
    episodesWatched: {
        type: Number,
        default: 0
    },
    totalEpisodes: {
        type: Number,
        default: 12
    },
    genre: [String],
    streamingLink: String
});

module.exports = mongoose.model('Anime', animeSchema);
