const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = "YOUR_SECRET_KEY";

const login = ({ email, password }) => {
    const user = users.find(u => u.email === email);
    if (!user) throw new Error("User not found");

    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) throw new Error("Invalid password");

    const token = jwt.sign(
        { id: user.id, name: user.name, role: user.role },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    return { token };
};

module.exports = { login };
