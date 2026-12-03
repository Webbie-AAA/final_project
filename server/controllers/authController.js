const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

async function register(req, res) {
    try {
        const { username, password } = req.body

        if (
            typeof username !== 'string' ||
            typeof password !== 'string' ||
            !username.trim() ||
            !password.trim() ||
            username.length < 3 ||
            password.length < 6
        ) {
            return res.status(400).json({ message: 'Invalid username or password' })
        }
        const existingUser = await User.findByUsername(username)
        if (existingUser) {
            return res.status(400).json({ message: 'An account with this username already exists' })
        }

        const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT_ROUNDS));
        const passwordHash = await bcrypt.hash(password, salt)

        const user = await User.createUser(username, passwordHash)

        return res.status(201).json({ 
            message: 'User registered successfully', 
            user: {user_id: user.user_id, username: user.username},
         })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: 'Internal server error' })
    }
}

async function login(req, res){
    const {username, password} = req.body;
    try{
       const user = await User.findByUsername(username);
       if(!user) {
            return res.status(401).json({message: 'Invalid credentials'})
       }
       const match = await bcrypt.compare( password, user.password)
       if (!match){
        return res.status(401).json({message: 'Invalid credentials'})
       }

     
        const token = jwt.sign(
            {user_id: user.user_id},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        )

      
        return res.status(200).json({
            token,
            user: {user_id: user.user_id, username: user.username}
        })    
              
       
    }catch(err){
        res.status(500).json({error: err.message})
    }
}

module.exports = { register, login }