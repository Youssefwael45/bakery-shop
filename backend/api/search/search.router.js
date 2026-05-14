const express = require('express');
const router = express.Router();
const { searchByKeyword, searchMultipleColumns, advancedSearch } = require('./search.services');

router.use(express.json());

/**
 * ROUTE 1: Simple search in a specific column
 * GET /search/simple?table=products&column=products_name&keyword=bread
 * 
 * Query Parameters:
 * - table: table name (products, users, orders, etc.)
 * - column: column name to search in
 * - keyword: search term
 * 
 * Response: Array of matching items
 */
router.get('/simple', (req, res) => {
  const { table, column, keyword } = req.query;

  // Validate required parameters
  if (!table || !column || !keyword) {
    return res.status(400).json({
      Status: 'Error',
      Message: 'Missing required parameters: table, column, keyword'
    });
  }

  // Perform search
  searchByKeyword(table, column, keyword, (err, results) => {
    if (err) {
      console.error('Search error:', err);
      return res.status(500).json({
        Status: 'Error',
        Message: err.message || 'Search failed'
      });
    }

    // No results found
    if (!results || results.length === 0) {
      return res.status(404).json({
        Status: 'Not Found',
        Message: `No items found matching "${keyword}" in ${table}.${column}`,
        results: []
      });
    }

    // Success response
    res.status(200).json({
      Status: 'Success',
      Message: `Found ${results.length} item(s)`,
      count: results.length,
      results: results
    });
  });

  console.log(`📝 Search Request: table=${table}, column=${column}, keyword=${keyword}`);
});

/**
 * ROUTE 2: Search across multiple columns
 * GET /search/general?table=products&columns=products_name,products_category&keyword=bread
 * 
 * Query Parameters:
 * - table: table name
 * - columns: comma-separated column names to search in
 * - keyword: search term
 * 
 * Response: Array of matching items
 */
router.get('/general', (req, res) => {
  const { table, columns, keyword } = req.query;

  // Validate required parameters
  if (!table || !columns || !keyword) {
    return res.status(400).json({
      Status: 'Error',
      Message: 'Missing required parameters: table, columns, keyword'
    });
  }

  // Convert comma-separated columns string to array
  const columnArray = columns.split(',').map(col => col.trim());

  // Perform search
  searchMultipleColumns(table, columnArray, keyword, (err, results) => {
    if (err) {
      console.error('Search error:', err);
      return res.status(500).json({
        Status: 'Error',
        Message: err.message || 'Search failed'
      });
    }

    // No results found
    if (!results || results.length === 0) {
      return res.status(404).json({
        Status: 'Not Found',
        Message: `No items found matching "${keyword}"`,
        results: []
      });
    }

    // Success response
    res.status(200).json({
      Status: 'Success',
      Message: `Found ${results.length} item(s)`,
      count: results.length,
      results: results
    });
  });

  console.log(`📝 General Search: table=${table}, columns=${columns}, keyword=${keyword}`);
});

/**
 * ROUTE 3: Advanced search with sorting and filtering
 * GET /search/advanced?table=products&column=products_name&keyword=bread&orderBy=products_price&order=DESC&limit=10
 * 
 * Query Parameters:
 * - table: table name
 * - column: column to search in
 * - keyword: search term
 * - orderBy: (optional) column to sort by, default='id'
 * - order: (optional) 'ASC' or 'DESC', default='ASC'
 * - limit: (optional) max results, default=50
 * 
 * Response: Array of matching items
 */
router.get('/advanced', (req, res) => {
  const { table, column, keyword, orderBy, order, limit } = req.query;

  // Validate required parameters
  if (!table || !column || !keyword) {
    return res.status(400).json({
      Status: 'Error',
      Message: 'Missing required parameters: table, column, keyword'
    });
  }

  // Build options object
  const options = {
    orderBy: orderBy || 'id',
    order: order || 'ASC',
    limit: limit ? parseInt(limit) : 50
  };

  // Perform search
  advancedSearch(table, column, keyword, options, (err, results) => {
    if (err) {
      console.error('Search error:', err);
      return res.status(500).json({
        Status: 'Error',
        Message: err.message || 'Search failed'
      });
    }

    // No results found
    if (!results || results.length === 0) {
      return res.status(404).json({
        Status: 'Not Found',
        Message: `No items found matching "${keyword}"`,
        results: []
      });
    }

    // Success response
    res.status(200).json({
      Status: 'Success',
      Message: `Found ${results.length} item(s)`,
      count: results.length,
      options: options,
      results: results
    });
  });

  console.log(`📝 Advanced Search: table=${table}, column=${column}, keyword=${keyword}, orderBy=${orderBy}, order=${order}`);
});

module.exports = router;
