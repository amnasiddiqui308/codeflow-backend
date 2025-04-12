const jwt = require("jsonwebtoken");
const User = require("../db/models/user");


const register = async (req, res) => {
    try {
        const { name, username, password } = req.body;

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists" });
        }

        const user = new User({
            name,
            username,
            password,
            image: ''
        });

        await user.save();

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });

        req.session.userId = user._id;

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: parseInt(process.env.COOKIE_MAX_AGE),
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                image: user.image
            },
            token
        });
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: "Internal server error during registration" });
    }
}

