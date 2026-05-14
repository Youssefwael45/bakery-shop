# Search API Guide - Bakery Shop Project

## 📌 Overview
This is a **clean, reusable search system** for your bakery shop project. It's designed to be:
- ✅ **Easy to understand** - Simple functions with clear examples
- ✅ **Secure** - Uses parameterized queries (prevents SQL injection)
- ✅ **Flexible** - Works for any table and column
- ✅ **Organized** - Follows your project structure

---

## 🚀 How to Use

### Step 1: Register the Search Router in Your Main Server
Open `backend/oop_server.js` and add this line (with other API routes):

```javascript
// Add this with your other API route imports
const searchRouter = require('./api/search/search.router');

// Add this with your other app.use() statements (usually around line 30-40)
app.use('/api/search', searchRouter);
```

**Example placement in oop_server.js:**
```javascript
// ... existing code ...

// API Routes
app.use('/api/products', require('./api/products/products.services'));
app.use('/api/users', require('./api/users/users.services'));
app.use('/api/search', searchRouter);  // ← Add this line

// ... rest of code ...
```

---

## 📚 Three Search Options

### Option 1: Simple Search (Recommended for beginners)
**Search in ONE column of a table**

```
GET /api/search/simple?table=products&column=products_name&keyword=bread
```

**Parameters:**
- `table` - Table name (e.g., 'products', 'users', 'orders')
- `column` - Column to search in (e.g., 'products_name')
- `keyword` - What to search for (e.g., 'bread')

**Response Example:**
```json
{
  "Status": "Success",
  "Message": "Found 3 item(s)",
  "count": 3,
  "results": [
    {
      "id": 1,
      "products_name": "White Bread",
      "products_price": 5.99
    },
    {
      "id": 2,
      "products_name": "Brown Bread",
      "products_price": 6.99
    }
  ]
}
```

---

### Option 2: General Search (Best for user search)
**Search across MULTIPLE columns at once**

```
GET /api/search/general?table=products&columns=products_name,products_category&keyword=bread
```

**Parameters:**
- `table` - Table name
- `columns` - Multiple columns (comma-separated, no spaces)
- `keyword` - What to search for

**Real Examples:**
```
# Search products by name OR category
GET /api/search/general?table=products&columns=products_name,products_category&keyword=sweet

# Search users by name OR email
GET /api/search/general?table=users&columns=user_name,user_email&keyword=john

# Search orders by status OR customer name
GET /api/search/general?table=orders&columns=order_status,customer_name&keyword=completed
```

---

### Option 3: Advanced Search (For sorting and filtering)
**Search + sort + limit results**

```
GET /api/search/advanced?table=products&column=products_name&keyword=bread&orderBy=products_price&order=DESC&limit=10
```

**Parameters:**
- `table` - Table name
- `column` - Column to search in
- `keyword` - What to search for
- `orderBy` - (Optional) Column to sort by (default: 'id')
- `order` - (Optional) 'ASC' or 'DESC' (default: 'ASC')
- `limit` - (Optional) Max results to return (default: 50)

**Real Examples:**
```
# Find bread products, sorted by price (highest first), limit 10
GET /api/search/advanced?table=products&column=products_name&keyword=bread&orderBy=products_price&order=DESC&limit=10

# Find users named 'john', sorted by ID, limit 5
GET /api/search/advanced?table=users&column=user_name&keyword=john&orderBy=id&order=ASC&limit=5

# Find orders, sort by date (newest first)
GET /api/search/advanced?table=orders&column=order_status&keyword=pending&orderBy=order_date&order=DESC
```

---

## 🎯 Quick Examples

### Search Products
```javascript
// Simple: Find all products with 'bread' in the name
fetch('/api/search/simple?table=products&column=products_name&keyword=bread')

// General: Find products that are either named 'donut' OR have 'sweet' category
fetch('/api/search/general?table=products&columns=products_name,products_category&keyword=sweet')

// Advanced: Find 'cake' products, sorted by price (cheapest first)
fetch('/api/search/advanced?table=products&column=products_name&keyword=cake&orderBy=products_price&order=ASC&limit=20')
```

### Search Users
```javascript
// Find user by name
fetch('/api/search/simple?table=users&column=user_name&keyword=john')

// Find user by name OR email
fetch('/api/search/general?table=users&columns=user_name,user_email&keyword=john')
```

### Search Orders
```javascript
// Find pending orders
fetch('/api/search/simple?table=orders&column=order_status&keyword=pending')

// Find orders sorted by newest first
fetch('/api/search/advanced?table=orders&column=order_status&keyword=completed&orderBy=order_date&order=DESC')
```

---

## ✅ Why This is Better Than the Original Code

| Feature | Old Code | New Code |
|---------|----------|----------|
| **SQL Injection Risk** | ❌ Yes (string concatenation) | ✅ No (parameterized queries) |
| **Error Handling** | ❌ Poor | ✅ Proper status codes |
| **Reusability** | ❌ Hard-coded | ✅ Generic functions |
| **Readability** | ❌ Confusing | ✅ Clear comments & examples |
| **Flexibility** | ❌ Limited | ✅ Works for any table |
| **Multiple Columns** | ❌ Not possible | ✅ Easy with general search |

---

## 🔧 Customization

### Add More Search Options
You can easily add more functions in `search.services.js`. For example:

```javascript
// Add range search (e.g., price between 5-10)
function searchByRange(table, column, min, max, callback) {
  const query = `SELECT * FROM ${table} WHERE ${column} BETWEEN ? AND ?`;
  con.query(query, [min, max], callback);
}

module.exports = {
  searchByKeyword,
  searchMultipleColumns,
  advancedSearch,
  searchByRange  // ← Add to exports
};
```

---

## 🐛 Troubleshooting

**Q: "Cannot find module './search.router.js'"**
- Make sure both files are in: `backend/api/search/`

**Q: Search returns no results**
- Check your table name is correct (case-sensitive)
- Check column name exists
- Try a different keyword

**Q: "Error: Missing required parameters"**
- Make sure all required parameters are in the URL
- Don't forget the `?` before first parameter and `&` between parameters

---

## 📝 Notes
- **LIMIT 50**: By default, searches return max 50 results (prevents slow queries)
- **LIKE query**: Searches are "flexible" - 'bread' finds 'White Bread', 'Bread Maker', etc.
- **Case-insensitive**: Search is case-insensitive (optional_bread = Bread = BREAD)

---

Happy searching! 🎉
