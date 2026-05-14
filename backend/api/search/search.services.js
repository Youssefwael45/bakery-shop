/**
 * Search services use the global `con` connection set up in oop_server.js
 */
 * Generic search function for the bakery shop
 * Searches for items in a specified table by a specific column
 * 
 * @param {string} table - Table name (e.g., 'products', 'users', 'orders')
 * @param {string} column - Column name to search in (e.g., 'products_name', 'user_email')
 * @param {string} keyword - Search keyword (what to look for)
 * @param {function} callback - Callback function(err, result)
 * 
 * Usage Example:
 * searchByKeyword('products', 'products_name', 'bread', (err, results) => {
 *   if (err) console.log('Error:', err);
 *   else console.log('Found:', results);
 * });
 */
function searchByKeyword(table, column, keyword, callback) {
  // Validate inputs
  if (!table || !column || !keyword) {
    return callback(new Error('Table, column, and keyword are required'));
  }

  // Use LIKE with wildcards for flexible search
  // This allows searching for partial matches (e.g., 'bread' matches 'white bread')
  const searchQuery = `SELECT * FROM ${table} WHERE ${column} LIKE ? LIMIT 50`;
  const searchTerm = `%${keyword}%`;

  con.query(searchQuery, [searchTerm], (err, result) => {
    if (err) {
      console.error(`Search error in ${table}.${column}:`, err);
      return callback(err, null);
    }
    callback(null, result);
  });
}

/**
 * Search multiple columns at once
 * Great for general search across different fields
 * 
 * @param {string} table - Table name
 * @param {array} columns - Array of column names (e.g., ['products_name', 'products_category'])
 * @param {string} keyword - Search keyword
 * @param {function} callback - Callback function(err, result)
 * 
 * Usage Example:
 * searchMultipleColumns('products', ['products_name', 'products_category'], 'bread', (err, results) => {
 *   if (err) console.log('Error:', err);
 *   else console.log('Found:', results);
 * });
 */
function searchMultipleColumns(table, columns, keyword, callback) {
  // Validate inputs
  if (!table || !columns || !Array.isArray(columns) || columns.length === 0 || !keyword) {
    return callback(new Error('Table, columns array, and keyword are required'));
  }

  // Build WHERE clause with multiple columns (OR condition)
  // Example: WHERE products_name LIKE ? OR products_category LIKE ?
  const whereConditions = columns.map(col => `${col} LIKE ?`).join(' OR ');
  const searchQuery = `SELECT * FROM ${table} WHERE ${whereConditions} LIMIT 50`;
  
  // Create array of search terms (one for each column)
  const searchTerms = columns.map(() => `%${keyword}%`);

  con.query(searchQuery, searchTerms, (err, result) => {
    if (err) {
      console.error(`Search error in ${table}:`, err);
      return callback(err, null);
    }
    callback(null, result);
  });
}

/**
 * Advanced search with sorting and filtering
 * 
 * @param {string} table - Table name
 * @param {string} column - Column to search in
 * @param {string} keyword - Search keyword
 * @param {object} options - Options object with properties:
 *   - orderBy: column to sort by (default: 'id')
 *   - order: 'ASC' or 'DESC' (default: 'ASC')
 *   - limit: max results (default: 50)
 * @param {function} callback - Callback function(err, result)
 * 
 * Usage Example:
 * advancedSearch('products', 'products_name', 'bread', {
 *   orderBy: 'products_price',
 *   order: 'DESC',
 *   limit: 10
 * }, (err, results) => {
 *   if (err) console.log('Error:', err);
 *   else console.log('Found:', results);
 * });
 */
function advancedSearch(table, column, keyword, options = {}, callback) {
  const orderBy = options.orderBy || 'id';
  const order = options.order === 'DESC' ? 'DESC' : 'ASC';
  const limit = options.limit || 50;

  const searchQuery = `SELECT * FROM ${table} WHERE ${column} LIKE ? ORDER BY ${orderBy} ${order} LIMIT ${limit}`;
  const searchTerm = `%${keyword}%`;

  con.query(searchQuery, [searchTerm], (err, result) => {
    if (err) {
      console.error(`Search error in ${table}.${column}:`, err);
      return callback(err, null);
    }
    callback(null, result);
  });
}

module.exports = {
  searchByKeyword,
  searchMultipleColumns,
  advancedSearch
};
