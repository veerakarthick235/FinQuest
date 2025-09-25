import fs from 'fs';
import path from 'path';
import Quest from '../models/Quest.js';

const __dirname = path.resolve();

const getQuests = async (req, res) => {
  try {
    const quests = await Quest.find({});
    res.json(quests);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export const seedQuests = async () => {
  try {
    const questCount = await Quest.countDocuments();
    if (questCount > 0) {
      console.log('Quests already exist. Seeding skipped.');
      return;
    }
    
    const data = fs.readFileSync(path.join(__dirname, 'server/content/quests.json'), 'utf8');
    const questsData = JSON.parse(data);

    if (questsData.length > 0) {
      await Quest.insertMany(questsData);
      console.log('Database has been seeded from quests.json!');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

export { getQuests };