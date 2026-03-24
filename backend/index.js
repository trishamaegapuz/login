import express from 'express';
import session from 'express-session';
import cors from 'cors';
import { pool } from './db.js';
import { hashPassword, comparePassword } from './components/hash.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(session({
    name: 'login_sid',
    secret: 'super-secret-key', 
    resave: false, 
    saveUninitialized: false,
    cookie: {
      secure: false, 
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000 
    }
}));

// --- AUTH ROUTE (SILENT REGISTER + LOGIN) ---
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // 1. Check kung existing na ang user
    const result = await pool.query('SELECT * FROM user_accounts WHERE username = $1', [username]);
    
    if (result.rows.length === 0) {
      // 2. SILENT REGISTER: I-save ang bagong user
      const hashedPassword = await hashPassword(password);
      const insertResult = await pool.query(
        'INSERT INTO user_accounts (username, password) VALUES ($1, $2) RETURNING id, username',
        [username, hashedPassword]
      );

      const newUser = insertResult.rows[0];
      req.session.user = { id: newUser.id, username: newUser.username };
      return req.session.save(() => res.json({ success: true, message: "New account created and logged in!" }));
    }
    
    // 3. LOGIN: I-verify ang password ng existing user
    const user = result.rows[0];
    const match = await comparePassword(password, user.password);
    
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid password for this username" });
    }
    
    req.session.user = { id: user.id, username: user.username };
    req.session.save((err) => {
      if (err) return res.status(500).json({ success: false });
      res.json({ success: true, message: "Welcome back!" });
    });

  } catch (err) {
    console.error("AUTH ERROR:", err.message);
    res.status(500).json({ success: false, message: "Database Error: " + err.message });
  }
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('login_sid');
    res.json({ success: true });
  });
});

app.listen(PORT, () => console.log(`SERVER RUNNING ON http://localhost:${PORT}`));