# Search API Guide - Bakery Shop Project

## 📌 Overview

This project supports **two ways to search**:

1. **Inside Entities** (recommended) — Each table has its own `/search` endpoint.
2. **Generic Search** (optional) — Reusable functions in `backend/api/search/` for custom queries.

---

## 🚀 How to Use: Search Inside Entities

Every entity now has a built-in `/search` endpoint that searches across multiple columns using `LIKE`.

### Products

```text
GET /api/products/search?search=bread
```

Searches: `name`, `category`, `price`

### Orders

```text
GET /api/orders/search?search=preparing
```

Searches: `status`, `total_amount`, `users_id`

### Users

```text
GET /api/users/search?search=john
```

Searches: `name`, `email`, `role`, `Phone_number`, `Address`

### Payments

```text
GET /api/payments/search?search=cash
```

Searches: `payment_method`, `amount`, `user_id`, `payment_date`

### Reviews

```text
GET /api/reviews/search?search=excellent
```

Searches: `rate`, `text`, `user_id`

### Delivery

```text
GET /api/delivery/search?search=tagamo3
```

Searches: `address`, `status`, `tracking_number`

---

## 📚 Backend Code Pattern

Each entity uses the same search pattern:

```js
router.get('/search', (req, res) => {
  const search = req.query.search;
  if (!search) {
    return res.status(400).json({ Status: 'Error', Message: 'Missing search parameter' });
  }

  const searchTerm = `%${search}%`;
  const query = `
    SELECT * FROM products 
    WHERE name LIKE ? 
       OR category LIKE ? 
       OR price LIKE ?
    ORDER BY id ASC
    LIMIT 50
  `;

  con.query(query, [searchTerm, searchTerm, searchTerm], function (err, result) {
    if (err) return res.status(500).json({ Status: 'Error', Message: err.message });
    res.json(result);
  });
});
```

Study notes:

- `%${search}%` wraps the keyword so partial matches work.
- `OR` connects multiple columns.
- `LIMIT 50` prevents slow queries.
- Search is inside each entity file (e.g., `products.services.js`).

---

## 📚 React Search Input

In the frontend, search is a simple input that calls the search endpoint:

```jsx
const [search, setSearch] = useState('');

const fetchProducts = (searchTerm = '') => {
  const url = searchTerm 
    ? `${process.env.REACT_APP_API_URL}/products/search?search=${encodeURIComponent(searchTerm)}`
    : `${process.env.REACT_APP_API_URL}/products`;
  axios.get(url).then(res => setProducts(res.data));
};

return (
  <input
    type="text"
    placeholder="Search..."
    value={search}
    onChange={(e) => {
      setSearch(e.target.value);
      fetchProducts(e.target.value);
    }}
  />
);
```

---

## 🔧 Generic Search (Optional)

If you need custom cross-table search, you can still use the generic search module in `backend/api/search/`.

### Simple Search

```text
GET /api/search/simple?table=products&column=name&keyword=bread
```

### General Search (multiple columns)

```text
GET /api/search/general?table=products&columns=name,category&keyword=bread
```

### Advanced Search (with sorting)

```text
GET /api/search/advanced?table=products&column=name&keyword=bread&orderBy=price&order=DESC&limit=10
```

---

## ✅ Why Search Inside Entities is Better

| Feature | Old Code | New Code |
|---------|----------|----------|
| **SQL Injection Risk** | ❌ Yes (string concatenation) | ✅ No (parameterized queries) |
| **Error Handling** | ❌ Poor | ✅ Proper status codes |
| **Location** | ❌ Separate router | ✅ Inside each entity |
| **Readability** | ❌ Confusing | ✅ Clear and consistent |
| **Multiple Columns** | ❌ Exact match only | ✅ `LIKE` across columns |

---

## 🐛 Troubleshooting

**Q: Search returns no results**
- Check your table name is correct (case-sensitive)
- Check column names exist
- Try a different keyword

**Q: "Error: Missing search parameter"**
- Make sure the `search` query parameter is in the URL
- Example: `/api/products/search?search=bread`

---

Happy searching! 🎉
