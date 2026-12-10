var mongoose = require('mongoose');
var bcrypt = require('bcrypt-nodejs');

// Define the schema
var userSchema = mongoose.Schema({

    local: {
        email: String,
        password: String
    }

});

// Generating a hash
userSchema.methods.generateHash = function (password) {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(8), null);
};

// Checking if password is valid
userSchema.methods.validPassword = function (password) {
    return bcrypt.compareSync(password, this.local.password);
};

// Export the model
module.exports = mongoose.model('User', userSchema);
