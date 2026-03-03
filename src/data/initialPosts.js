

const initialPosts = [
  {
    id: 'post-1',
    title: 'Getting Started with React Hooks',
    content: `React Hooks are a powerful feature introduced in React 16.8 that allow you to use state and other React features without writing a class component.

The most commonly used hooks are:

**useState** - For managing component state
\`\`\`
const [count, setCount] = useState(0);
\`\`\`

**useEffect** - For side effects like data fetching
\`\`\`
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);
\`\`\`

**useRef** - For accessing DOM elements
\`\`\`
const inputRef = useRef(null);
\`\`\`

Hooks make your code cleaner and more reusable. They're now the recommended way to write React components!`,
    category: 'Technology',
    authorId: 'writer-1',
    authorName: 'Sarah Johnson',
    likes: ['user-1', 'user-2'],
    comments: [
      {
        id: 'comment-1',
        userId: 'user-1',
        userName: 'John Doe',
        text: 'Great explanation! This helped me understand hooks better.',
        date: '2026-01-15'
      }
    ]
  },
  {
    id: 'post-2',
    title: 'Understanding Redux Toolkit',
    content: `Redux Toolkit is the official, recommended way to write Redux logic. It simplifies the most common Redux use cases.

**Key Features:**

1. **configureStore** - Sets up a Redux store with good defaults
2. **createSlice** - Generates action creators and reducers
3. **createAsyncThunk** - Handles async logic (though we're not using middleware here)

**Example Slice:**
\`\`\`
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 },
    decrement: state => { state.value -= 1 }
  }
});
\`\`\`

Redux Toolkit uses Immer internally, so you can write "mutating" logic that actually creates immutable updates. This makes your code much cleaner!`,
    category: 'Technology',
    authorId: 'writer-1',
    authorName: 'Sarah Johnson',
    likes: ['user-2'],
    comments: []
  },
  {
    id: 'post-3',
    title: '10 Tips for Productive Remote Work',
    content: `Working from home can be challenging. Here are my top tips for staying productive:

1. **Create a dedicated workspace** - Separate work from relaxation areas
2. **Set regular hours** - Maintain a consistent schedule
3. **Take breaks** - Use the Pomodoro technique (25 min work, 5 min break)
4. **Stay connected** - Regular video calls with your team
5. **Dress for work** - It puts you in the right mindset
6. **Minimize distractions** - Turn off social media notifications
7. **Exercise daily** - Even a short walk helps
8. **Set boundaries** - Let family know your work hours
9. **Use productivity tools** - Trello, Notion, or simple to-do lists
10. **End your day properly** - Close your laptop and step away

Remember, productivity is about quality, not quantity. Find what works best for you!`,
    category: 'Lifestyle',
    authorId: 'writer-2',
    authorName: 'Michael Chen',
    likes: ['user-1', 'writer-1'],
    comments: [
      {
        id: 'comment-2',
        userId: 'writer-1',
        userName: 'Sarah Johnson',
        text: 'The Pomodoro technique changed my life! Highly recommend.',
        date: '2026-01-16'
      }
    ]
  },
  {
    id: 'post-4',
    title: 'Exploring the Mountains of Switzerland',
    content: `Last summer, I had the incredible opportunity to hike through the Swiss Alps. Here's my travel journal:

**Day 1: Zermatt**
Arrived at the base of the Matterhorn. The view was breathtaking! Stayed at a cozy chalet and enjoyed traditional fondue.

**Day 2: Gornergrat Railway**
Took the cogwheel train up to Gornergrat (3,089m). The panoramic view of 29 peaks over 4,000m was simply stunning.

**Day 3: Five Lakes Walk**
Hiked the famous 5-Seenweg trail. Each lake reflected the Matterhorn perfectly. Brought lunch and had a picnic by Stellisee.

**Day 4: Glacier Paradise**
Cable car to Europe's highest viewing platform at 3,883m. Touched eternal snow and visited the ice palace.

**Tips:**
- Book accommodations early (especially July-August)
- Get a Swiss Travel Pass for unlimited train rides
- Pack layers - weather changes quickly at altitude
- Bring a good camera - you'll need it!

Switzerland is expensive but worth every penny. The natural beauty is unmatched!`,
    category: 'Travel',
    authorId: 'writer-2',
    authorName: 'Michael Chen',
    likes: [],
    comments: []
  },
  {
    id: 'post-5',
    title: 'Building a REST API with Node.js',
    content: `In this tutorial, we'll build a simple REST API using Node.js and Express.

**Step 1: Initialize your project**
\`\`\`
npm init -y
npm install express
\`\`\`

**Step 2: Create server.js**
\`\`\`
const express = require('express');
const app = express();

app.use(express.json());

// GET all items
app.get('/api/items', (req, res) => {
  res.json(items);
});

// POST new item
app.post('/api/items', (req, res) => {
  const newItem = req.body;
  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

**Step 3: Test with Postman or curl**

This is just the beginning! You can add:
- Database connection (MongoDB, PostgreSQL)
- Authentication (JWT)
- Validation (Joi)
- Error handling middleware

Happy coding!`,
    category: 'Technology',
    authorId: 'writer-3',
    authorName: 'Emily Davis',
    likes: ['user-1', 'user-2', 'writer-1', 'writer-2'],
    comments: [
      {
        id: 'comment-3',
        userId: 'user-2',
        userName: 'Alice Smith',
        text: 'Can you do a follow-up on adding authentication?',
        date: '2026-01-17'
      },
      {
        id: 'comment-4',
        userId: 'writer-3',
        userName: 'Emily Davis',
        text: 'Great idea! I\'ll write a JWT authentication tutorial next week.',
        date: '2026-01-17'
      }
    ]
  },
  {
    id: 'post-6',
    title: 'The Art of Making Perfect Coffee at Home',
    content: `After years of experimentation, I've finally mastered home coffee brewing. Here's what I've learned:

**Equipment You Need:**
- Burr grinder (blade grinders create uneven grounds)
- Scale (precision matters!)
- Gooseneck kettle (for pour-over control)
- Quality brewing device (V60, Chemex, or French Press)

**The Golden Ratio:**
- 1:15 to 1:17 coffee to water ratio
- Example: 20g coffee : 300g water

**Water Temperature:**
- 195-205°F (90-96°C)
- Just off boiling

**Grind Size:**
- French Press: Coarse (like sea salt)
- Pour Over: Medium (like sand)
- Espresso: Fine (like powder)

**My Pour-Over Recipe:**
1. Boil water, let it cool 30 seconds
2. Add 20g medium-ground coffee to filter
3. Bloom with 40g water, wait 30 seconds
4. Pour in circles until 300g total
5. Enjoy!

Fresh beans make the biggest difference. Buy from local roasters and use within 2-4 weeks of roasting.`,
    category: 'Lifestyle',
    authorId: 'writer-3',
    authorName: 'Emily Davis',
    likes: ['writer-2'],
    comments: []
  }
];

export default initialPosts;
