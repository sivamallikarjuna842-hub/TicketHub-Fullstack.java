# TicketHub - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### 2. Build for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

The built files will be in the `dist/` directory.

---

## 🎯 Feature Tour

### Home Screen - Event Browser

1. **Search Events**
   - Type in the search bar to find events
   - Searches by name, location, and category
   - Real-time filtering

2. **Filter by Category**
   - Click category buttons: Movie, Concert, Sports, Theater
   - Select "All" to see all events
   - Shows matching event count

3. **Sort Events**
   - Top Rated (default) - Best ratings first
   - Price (Low to High) - Budget-friendly options
   - Availability - Most seats available first

4. **View Event Details**
   - Event name and rating
   - Date and time
   - Location
   - Availability bar (shows % of seats left)
   - Ticket price
   - Click "Book" to proceed

### Seat Selection Screen

1. **View Seat Layout**
   - Grid represents actual venue layout
   - Rows labeled A-J
   - Columns numbered 1-10

2. **Select Seats**
   - Click on green seats to select
   - Selected seats turn blue
   - Can select multiple seats
   - Booked seats are gray (disabled)

3. **Check Booking Summary**
   - Shows selected seat numbers
   - Real-time price calculation
   - Taxes included (18% GST)
   - Total amount displayed

4. **VIP Priority Option**
   - Checkbox for fast-track booking
   - Instant confirmation (no extra charge)
   - Regular bookings use queue

5. **Complete Booking**
   - Click "Book X Seat(s)" button
   - System processes booking
   - Confirms in booking queue

### Booking Confirmation

1. **View Your Tickets**
   - Each ticket shows seat number
   - QR code for entry
   - Unique ticket ID
   - Booking timestamp

2. **Copy Ticket ID**
   - Click "Copy ID" button
   - ID copied to clipboard
   - Shows confirmation checkmark

3. **Important Information**
   - Arrival time requirement
   - What to bring
   - Ticket validity
   - Cancellation policy

4. **Actions**
   - Download confirmation
   - Print tickets
   - Continue shopping

### My Tickets Screen

1. **View Upcoming Events**
   - Shows all active bookings
   - Event name and rating
   - Date and seat number
   - Booking time

2. **Expand Ticket Details**
   - Click on ticket to expand
   - View full ticket information
   - See QR code
   - View booking details

3. **Cancel Tickets**
   - Click "Cancel Ticket"
   - Confirm cancellation
   - Ticket moved to cancelled section

---

## 👥 Sample Users

The system comes with two pre-configured users:

### User 1: John Doe (VIP)
- Click "Switch User" to access
- VIP member (fast-track booking)
- Pre-configured sample bookings

### User 2: Jane Smith (Regular)
- Default user on app start
- Regular member (standard queue)
- No pre-booked tickets

You can view different booking histories by switching users.

---

## 📊 Sample Events

### 6 Pre-loaded Events

1. **Avengers: Endgame** 🎬
   - Type: Movie
   - Price: ₹150
   - Rating: 9.2/10
   - Date: Dec 25, 2024

2. **The Rolling Stones Live** 🎸
   - Type: Concert
   - Price: ₹500
   - Rating: 9.8/10
   - Date: Dec 28, 2024

3. **FIFA World Cup Final** ⚽
   - Type: Sports
   - Price: ₹800
   - Rating: 9.5/10
   - Date: Dec 20, 2024

4. **Hamlet - Shakespeare Classic** 🎭
   - Type: Theater
   - Price: ₹200
   - Rating: 8.9/10
   - Date: Dec 22, 2024

5. **Dune: Part Two** 🎬
   - Type: Movie
   - Price: ₹180
   - Rating: 8.5/10
   - Date: Dec 26, 2024

6. **Jazz Night: Miles Davis Tribute** 🎵
   - Type: Concert
   - Price: ₹250
   - Rating: 9.1/10
   - Date: Dec 29, 2024

---

## 🎮 Interactive Demo Scenarios

### Scenario 1: Book a Movie Ticket

```
1. Home Screen
   └─ Search: "Avengers"
      └─ See filtered results
         └─ Click "Book" on Avengers: Endgame

2. Seat Selection
   └─ Select seats A1, A2, A3 (same row)
      └─ See price: ₹450 + ₹81 tax = ₹531

3. Booking Confirmation
   └─ See two tickets generated
      └─ Copy ticket IDs
         └─ Download confirmation

4. My Tickets
   └─ View new bookings
      └─ See QR codes
```

### Scenario 2: Find Alternative Seats

```
1. Browse events
   └─ Filter by "Concert"

2. Select concert with decent availability
   └─ Choose a seat group

3. System uses BFS to find nearby seats
   └─ If selected seat taken, suggest alternatives
      └─ Book suggested seat with similar view

Real DSA in action: Graph BFS finding nearby seats!
```

### Scenario 3: VIP Fast-Track Booking

```
1. Switch to John Doe (VIP user)

2. Select concert

3. Choose seats

4. Check "VIP Priority Processing"
   └─ Your booking gets priority in queue
      └─ Instant confirmation
         └─ Jump ahead of regular bookings

VIP priority queue in action!
```

### Scenario 4: Manage Tickets

```
1. My Tickets screen
   └─ See upcoming bookings

2. Click on ticket to expand
   └─ See full details
      └─ Copy ticket ID
         └─ View QR code

3. Cancel a ticket
   └─ Confirm cancellation
      └─ Seat becomes available
         └─ Ticket moves to cancelled section

BFS seats released back to pool!
```

---

## 🔍 Behind the Scenes - DSA in Action

### When You Search for Events
- **Algorithm**: Full-text search with filtering
- **Result**: O(n) - linear but optimized

### When Events Are Sorted
- **Algorithm**: Merge Sort for ratings (stable)
- **Result**: O(n log n) - stable sorting

### When You Select Seats
- **Algorithm**: Graph node marking
- **Result**: O(1) - instant visual feedback

### When System Finds Alternative Seats
- **Algorithm**: BFS on SeatGraph
- **Result**: O(V+E) - breadth-first exploration

### When You Book Tickets
- **Algorithm**: Priority Queue processing
- **Result**: O(log n) per booking - queue management

### When You View Your Tickets
- **Algorithm**: Hash Table lookup
- **Result**: O(1) - instant retrieval

---

## 🎨 UI Components Explained

### Event Card
- Shows event preview
- Displays availability bar
- Has category badge
- Shows rating with stars
- Book button always visible

### Seat Grid
- 10 columns (1-10)
- 10 rows (A-J)
- Color-coded:
  - Green = Available
  - Blue = Your selection
  - Gray = Already booked

### Booking Summary
- Updates as you select
- Shows tax breakdown
- Displays total with GST
- VIP option checkbox

### Ticket Details
- Unique ticket ID
- QR code (placeholder)
- Booking information
- Event details
- Entry instructions

---

## ⚙️ Customization Tips

### Change Sample Events
Edit `src/lib/backend.ts` in `initializeSampleData()` method:
```typescript
const sampleEvents: Event[] = [
  {
    id: 'evt-custom',
    name: 'Your Event Name',
    price: 100,
    rating: 9.0,
    // ... other properties
  },
  // Add more events
];
```

### Modify Seat Grid Size
In `initializeSeatGraph()` method:
```typescript
const cols = 10;  // Change this
const rows = Math.ceil(totalSeats / cols);
```

### Change Tax Percentage
In components, find:
```typescript
Math.round(totalPrice * 0.18)  // 18% is GST
```
Change `0.18` to your desired tax rate.

### Customize Colors
All components use Tailwind CSS. Look for:
- `bg-indigo-600` - Primary color
- `text-indigo-600` - Text accent
- `from-indigo-600 to-purple-600` - Gradients

Change `indigo` to any Tailwind color: `blue`, `purple`, `pink`, `green`, etc.

---

## 🐛 Troubleshooting

### Events Not Showing
- Check internet connection (API mock is local)
- Refresh the page
- Clear browser cache

### Seats Not Selecting
- Make sure seat is available (not gray)
- Try clicking center of seat button
- Refresh page if stuck

### Tickets Not Appearing
- Switch users to see different bookings
- Check "My Tickets" section
- Tickets appear immediately after booking

### Slow Performance
- Clear browser cache
- Close other tabs
- Restart development server
- Check browser console for errors

---

## 📚 Learn More

See detailed documentation:
- **README.md** - Feature overview and tech stack
- **TECHNICAL_ARCHITECTURE.md** - Deep dive into algorithms and design

---

## 🎓 Learning Objectives

Using TicketHub, you'll learn:

✅ React component architecture
✅ State management patterns
✅ Tailwind CSS styling
✅ TypeScript type safety
✅ Backend service design
✅ Data structures (Queue, Graph, Hash Table)
✅ Algorithms (BFS, Merge Sort, Quick Sort)
✅ Full-stack system design
✅ UI/UX best practices
✅ Performance optimization

---

## 🚀 Next Steps

1. **Explore the Code**
   - Read `src/App.tsx` for app flow
   - Check `src/lib/backend.ts` for service logic
   - Review `src/lib/dsa.ts` for algorithms

2. **Modify Components**
   - Change colors and styling
   - Add new events
   - Customize seat grid

3. **Extend Functionality**
   - Add payment processing
   - Implement real backend API
   - Add user authentication
   - Create mobile app

4. **Deploy**
   - Build: `npm run build`
   - Deploy to Vercel, Netlify, or similar
   - Share with others!

---

## 💡 Tips & Tricks

1. **Search is Real-Time**: Type and see results instantly
2. **Multi-Select**: Choose multiple seats in any pattern
3. **Price Calculation**: Automatic with 18% tax
4. **Responsive Design**: Works on desktop, tablet, mobile
5. **Keyboard Shortcuts**: Use Tab to navigate UI
6. **Dark Mode**: Browser native - system respects preference
7. **Print Tickets**: Use browser print function (Ctrl+P)

---

## 📞 Support

For issues or questions:
1. Check the README.md
2. Review TECHNICAL_ARCHITECTURE.md
3. Check code comments
4. Inspect browser console for errors

---

**Happy Booking! 🎫**

Enjoy exploring TicketHub - a complete full-stack ticketing system!
