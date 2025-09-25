import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

// ... (seedUser, registerUser, and loginUser functions remain the same)
export const seedUser = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) return;
    await User.create({
      username: 'player1',
      email: 'player1@example.com',
      password: 'password123',
    });
    console.log('Default user "player1" created!');
  } catch (error) {
    console.error('Error creating default user', error);
  }
};

export const registerUser = async (req, res) => {
    const { username, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });
    const user = await User.create({ username, email, password });
    if (user) {
        res.status(201).json({_id: user._id, username: user.username, email: user.email, token: generateToken(res, user._id)});
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
        res.json({_id: user._id, username: user.username, email: user.email, token: generateToken(res, user._id)});
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};


// --- THIS FUNCTION IS UPDATED WITH TESTS ---
export const getUserStats = async (req, res) => {
    try {
        const user = await User.findOne({ username: 'player1' });
        
        // TEST 1: Log what the database returns when the Header asks for points
        console.log(`--- HEADER DATA FETCH ---`);
        console.log(`Found points in DB for player1: ${user.points}`);
        console.log(`-----------------------`);

        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ points: user.points });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// --- THIS FUNCTION IS UPDATED WITH TESTS ---
export const updateProgress = async (req, res) => {
    try {
        const { userId, score } = req.body;
        const pointsEarned = score * 100;
        
        // TEST 2: Log what the Quiz sends to the server
        console.log(`--- QUIZ SCORE RECEIVED ---`);
        console.log(`Received score: ${score} for user: ${userId}. Points to add: ${pointsEarned}`);

        const user = await User.findOne({ username: userId });
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        console.log(`Before update, DB points for ${userId}: ${user.points}`);
        
        user.points += pointsEarned;
        await user.save();
        
        // TEST 3: Log the final result after saving to the database
        console.log(`After update, DB points for ${userId}: ${user.points}`);
        console.log(`-------------------------`);
        
        res.json({ newTotalPoints: user.points });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};